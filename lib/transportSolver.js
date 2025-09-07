// Implementare JavaScript a algoritmului de programare liniară pentru problema de transport
// Folosește metoda simplex simplificată

class TransportSolver {
  constructor(supply, demand, costs) {
    this.supply = [...supply]
    this.demand = [...demand]
    this.costs = costs.map(row => [...row])
    this.numSources = supply.length
    this.numDestinations = demand.length
    
    this.totalSupply = this.supply.reduce((sum, val) => sum + val, 0)
    this.totalDemand = this.demand.reduce((sum, val) => sum + val, 0)
    this.isBalanced = Math.abs(this.totalSupply - this.totalDemand) < 1e-6
  }

  balanceProblem() {
    if (this.isBalanced) {
      return { supply: this.supply, demand: this.demand, costs: this.costs }
    }

    if (this.totalSupply > this.totalDemand) {
      // Adaugă o destinație fictivă
      const dummyDemand = this.totalSupply - this.totalDemand
      this.demand.push(dummyDemand)
      // Costurile pentru destinația fictivă sunt 0
      for (let i = 0; i < this.numSources; i++) {
        this.costs[i].push(0)
      }
      this.numDestinations++
    } else {
      // Adaugă o sursă fictivă
      const dummySupply = this.totalDemand - this.totalSupply
      this.supply.push(dummySupply)
      // Costurile pentru sursa fictivă sunt 0
      this.costs.push(new Array(this.numDestinations).fill(0))
      this.numSources++
    }

    return { supply: this.supply, demand: this.demand, costs: this.costs }
  }

  // Metoda simplex simplificată pentru programare liniară
  simplex(c, A_ub, b_ub, A_eq, b_eq) {
    const numVars = c.length
    const numIneq = A_ub.length
    const numEq = A_eq.length

    // Construiește tabelul simplex
    const tableau = []
    
    // Adaugă constrângerile de inegalitate
    for (let i = 0; i < numIneq; i++) {
      const row = [...A_ub[i], ...new Array(numEq).fill(0), b_ub[i]]
      if (i < numIneq) {
        row[numVars + i] = 1 // variabile de slack
      }
      tableau.push(row)
    }

    // Adaugă constrângerile de egalitate
    for (let i = 0; i < numEq; i++) {
      const row = [...A_eq[i], ...new Array(numEq).fill(0), b_eq[i]]
      tableau.push(row)
    }

    // Adaugă rândul funcției obiectiv
    const objectiveRow = [...c.map(x => -x), ...new Array(numEq).fill(0), 0]
    tableau.push(objectiveRow)

    // Iterează până când soluția este optimă
    let iterations = 0
    const maxIterations = 1000

    while (iterations < maxIterations) {
      // Găsește coloana pivot (cea mai negativă din rândul obiectiv)
      let pivotCol = -1
      let minValue = 0
      
      for (let j = 0; j < numVars; j++) {
        if (objectiveRow[j] < minValue) {
          minValue = objectiveRow[j]
          pivotCol = j
        }
      }

      if (pivotCol === -1) {
        break // Soluția este optimă
      }

      // Găsește rândul pivot
      let pivotRow = -1
      let minRatio = Infinity

      for (let i = 0; i < tableau.length - 1; i++) {
        if (tableau[i][pivotCol] > 0) {
          const ratio = tableau[i][tableau[i].length - 1] / tableau[i][pivotCol]
          if (ratio < minRatio) {
            minRatio = ratio
            pivotRow = i
          }
        }
      }

      if (pivotRow === -1) {
        throw new Error('Problema este nemărginită')
      }

      // Efectuează pivotarea
      const pivotElement = tableau[pivotRow][pivotCol]
      
      // Normalizează rândul pivot
      for (let j = 0; j < tableau[pivotRow].length; j++) {
        tableau[pivotRow][j] /= pivotElement
      }

      // Elimină coloana pivot din celelalte rânduri
      for (let i = 0; i < tableau.length; i++) {
        if (i !== pivotRow) {
          const factor = tableau[i][pivotCol]
          for (let j = 0; j < tableau[i].length; j++) {
            tableau[i][j] -= factor * tableau[pivotRow][j]
          }
        }
      }

      iterations++
    }

    // Extrage soluția
    const solution = new Array(numVars).fill(0)
    
    for (let i = 0; i < numVars; i++) {
      let basicRow = -1
      let nonZeroCount = 0
      
      for (let j = 0; j < tableau.length - 1; j++) {
        if (Math.abs(tableau[j][i] - 1) < 1e-6) {
          basicRow = j
          nonZeroCount++
        } else if (Math.abs(tableau[j][i]) > 1e-6) {
          nonZeroCount++
        }
      }
      
      if (nonZeroCount === 1 && basicRow !== -1) {
        solution[i] = tableau[basicRow][tableau[basicRow].length - 1]
      }
    }

    const objectiveValue = tableau[tableau.length - 1][tableau[tableau.length - 1].length - 1]

    return {
      solution,
      objectiveValue: -objectiveValue, // Negativ pentru că am folosit -c
      iterations
    }
  }

  solve() {
    try {
      // Echilibrează problema
      const { supply, demand, costs } = this.balanceProblem()

      // Construiește matricea coeficienților pentru constrângeri
      const numVars = this.numSources * this.numDestinations
      
      // Constrângeri pentru ofertă (suma pe fiecare rând <= supply[i])
      const supplyConstraints = []
      for (let i = 0; i < this.numSources; i++) {
        const constraint = new Array(numVars).fill(0)
        for (let j = 0; j < this.numDestinations; j++) {
          constraint[i * this.numDestinations + j] = 1
        }
        supplyConstraints.push(constraint)
      }

      // Constrângeri pentru cerere (suma pe fiecare coloană >= demand[j])
      const demandConstraints = []
      for (let j = 0; j < this.numDestinations; j++) {
        const constraint = new Array(numVars).fill(0)
        for (let i = 0; i < this.numSources; i++) {
          constraint[i * this.numDestinations + j] = 1
        }
        demandConstraints.push(constraint)
      }

      // Funcția obiectiv (costurile liniarizate)
      const c = costs.flat()

      // Rezolvă problema de programare liniară
      const result = this.simplex(c, supplyConstraints, supply, demandConstraints, demand)

      if (result.solution) {
        // Rezultatul este un vector liniarizat, îl transformăm în matrice
        const solution = []
        for (let i = 0; i < this.numSources; i++) {
          const row = []
          for (let j = 0; j < this.numDestinations; j++) {
            row.push(result.solution[i * this.numDestinations + j])
          }
          solution.push(row)
        }

        return {
          success: true,
          solution,
          total_cost: result.objectiveValue,
          supply,
          demand,
          costs,
          balanced: this.isBalanced,
          iterations: result.iterations
        }
      } else {
        return {
          success: false,
          error: 'Problema nu a putut fi rezolvată'
        }
      }

    } catch (error) {
      return {
        success: false,
        error: `Eroare la rezolvarea problemei: ${error.message}`
      }
    }
  }
}

export function solveTransportProblem(data) {
  try {
    const { supply, demand, costs } = data

    // Validează datele de intrare
    if (!Array.isArray(supply) || !Array.isArray(demand) || !Array.isArray(costs)) {
      return { success: false, error: 'Datele trebuie să fie array-uri' }
    }

    if (supply.length !== costs.length) {
      return { success: false, error: 'Numărul de surse nu corespunde cu matricea de costuri' }
    }

    if (demand.length !== costs[0].length) {
      return { success: false, error: 'Numărul de destinații nu corespunde cu matricea de costuri' }
    }

    // Creează și rezolvă problema
    const problem = new TransportSolver(supply, demand, costs)
    const result = problem.solve()

    return result

  } catch (error) {
    return {
      success: false,
      error: `Eroare la procesarea datelor: ${error.message}`
    }
  }
}
