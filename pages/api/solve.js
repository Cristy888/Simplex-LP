import { solveTransportProblem } from '../../lib/transportSolver'

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Metoda nu este permisă' })
  }

  const { supply, demand, costs } = req.body

  // Validează datele de intrare
  if (!supply || !demand || !costs) {
    return res.status(400).json({ 
      success: false, 
      error: 'Datele de intrare sunt incomplete' 
    })
  }

  if (!Array.isArray(supply) || !Array.isArray(demand) || !Array.isArray(costs)) {
    return res.status(400).json({ 
      success: false, 
      error: 'Datele trebuie să fie array-uri' 
    })
  }

  if (supply.length !== costs.length) {
    return res.status(400).json({ 
      success: false, 
      error: 'Numărul de surse nu corespunde cu matricea de costuri' 
    })
  }

  if (demand.length !== costs[0].length) {
    return res.status(400).json({ 
      success: false, 
      error: 'Numărul de destinații nu corespunde cu matricea de costuri' 
    })
  }

  // Verifică dacă toate valorile sunt pozitive
  const allValues = [...supply, ...demand, ...costs.flat()]
  if (allValues.some(val => val < 0 || isNaN(val))) {
    return res.status(400).json({ 
      success: false, 
      error: 'Toate valorile trebuie să fie pozitive și numerice' 
    })
  }

  try {
    // Rezolvă problema folosind solver-ul JavaScript
    const result = solveTransportProblem({ supply, demand, costs })
    
    if (result.success) {
      res.status(200).json(result)
    } else {
      res.status(400).json(result)
    }

  } catch (error) {
    console.error('Handler error:', error)
    res.status(500).json({
      success: false,
      error: `Eroare internă: ${error.message}`
    })
  }
}
