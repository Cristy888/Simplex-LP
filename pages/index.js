import { useState } from 'react'
import Head from 'next/head'
import { Truck, Calculator, BarChart3 } from 'lucide-react'

export default function Home() {
  const [problemData, setProblemData] = useState({
    supply: ['10', '15', '20'],
    demand: ['12', '18', '15'],
    costs: [
      ['2', '3', '1'],
      ['4', '2', '3'],
      ['1', '4', '2']
    ]
  })
  
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const handleSupplyChange = (index, value) => {
    const newSupply = [...problemData.supply]
    // Allow empty string for better UX when typing
    newSupply[index] = value === '' ? '' : (parseInt(value) || 0)
    setProblemData({ ...problemData, supply: newSupply })
  }

  const handleDemandChange = (index, value) => {
    const newDemand = [...problemData.demand]
    // Allow empty string for better UX when typing
    newDemand[index] = value === '' ? '' : (parseInt(value) || 0)
    setProblemData({ ...problemData, demand: newDemand })
  }

  const handleCostChange = (row, col, value) => {
    const newCosts = problemData.costs.map(row => [...row])
    // Allow empty string for better UX when typing
    newCosts[row][col] = value === '' ? '' : (parseInt(value) || 0)
    setProblemData({ ...problemData, costs: newCosts })
  }

  const addSource = () => {
    const newSupply = [...problemData.supply, '']
    const newCosts = [...problemData.costs, new Array(problemData.demand.length).fill('')]
    setProblemData({ ...problemData, supply: newSupply, costs: newCosts })
  }

  const removeSource = (index) => {
    if (problemData.supply.length > 1) {
      const newSupply = problemData.supply.filter((_, i) => i !== index)
      const newCosts = problemData.costs.filter((_, i) => i !== index)
      setProblemData({ ...problemData, supply: newSupply, costs: newCosts })
    }
  }

  const addDestination = () => {
    const newDemand = [...problemData.demand, '']
    const newCosts = problemData.costs.map(row => [...row, ''])
    setProblemData({ ...problemData, demand: newDemand, costs: newCosts })
  }

  const removeDestination = (index) => {
    if (problemData.demand.length > 1) {
      const newDemand = problemData.demand.filter((_, i) => i !== index)
      const newCosts = problemData.costs.map(row => row.filter((_, i) => i !== index))
      setProblemData({ ...problemData, demand: newDemand, costs: newCosts })
    }
  }

  const solveProblem = async () => {
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      // Convert string values back to numbers for the API
      const dataToSend = {
        supply: problemData.supply.map(val => val === '' ? 0 : parseInt(val) || 0),
        demand: problemData.demand.map(val => val === '' ? 0 : parseInt(val) || 0),
        costs: problemData.costs.map(row => 
          row.map(val => val === '' ? 0 : parseInt(val) || 0)
        )
      }

      const response = await fetch('/api/solve', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(dataToSend),
      })

      const data = await response.json()

      if (data.success) {
        setResult(data)
      } else {
        setError(data.error)
      }
    } catch (err) {
      setError('Eroare la comunicarea cu serverul: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  // Exportul rezultatelor a fost eliminat conform cerinței

  return (
    <>
      <Head>
        <title>Optimizare Transport - Programare Liniară</title>
        <meta name="description" content="Aplicație web pentru rezolvarea problemelor de transport folosind programare liniară" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="container">
        <header style={{ 
          textAlign: 'center', 
          marginBottom: '3rem',
          padding: '0 1rem'
        }}>
          <h1 style={{ 
            fontSize: '2.5rem', 
            marginBottom: '1rem', 
            color: '#1a365d',
            lineHeight: '1.2'
          }}>
            <Truck style={{ 
              marginRight: '1rem', 
              display: 'inline',
              width: '2.5rem',
              height: '2.5rem'
            }} />
            Optimizare Transport
          </h1>
          <p style={{ 
            fontSize: '1.2rem', 
            color: '#2d3748', 
            marginBottom: '2rem',
            lineHeight: '1.4'
          }}>
            Rezolvă probleme de transport folosind programare liniară
          </p>
          
          {/* Secțiunea de explicații pentru utilizatorii noi */}
          <div style={{ 
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', 
            color: 'white', 
            padding: '2rem', 
            borderRadius: '12px', 
            marginBottom: '2rem',
            textAlign: 'left'
          }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>
              🚛 Ce face această aplicație?
            </h2>
            <p style={{ fontSize: '1.1rem', marginBottom: '1rem', lineHeight: '1.6' }}>
              Această aplicație rezolvă <strong>problemele de transport</strong> - situații în care trebuie să transporti 
              produse de la mai multe depozite (surse) către mai multe magazine (destinații) cu <strong>costul total minim</strong>.
            </p>
            
            <div className="grid-2" style={{ marginTop: '1.5rem' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#fbb6ce' }}>
                  📋 Exemplu concret:
                </h3>
                <ul style={{ fontSize: '1rem', lineHeight: '1.5' }}>
                  <li>Ai 3 depozite cu 10, 15, 20 tone de marfă</li>
                  <li>Ai 3 magazine care au nevoie de 12, 18, 15 tone</li>
                  <li>Costurile de transport variază între depozite și magazine</li>
                  <li><strong>Scopul:</strong> Minimizează costul total de transport</li>
                </ul>
              </div>
              
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#fbb6ce' }}>
                  🎯 Cum funcționează:
                </h3>
                <ol style={{ fontSize: '1rem', lineHeight: '1.5' }}>
                  <li>Introduci <strong>oferta</strong> (cantitatea disponibilă)</li>
                  <li>Introduci <strong>cererea</strong> (cantitatea necesară)</li>
                  <li>Completezi <strong>matricea de costuri</strong></li>
                  <li>Aplicația calculează <strong>soluția optimă</strong></li>
                </ol>
              </div>
            </div>
          </div>
        </header>

        <div className="grid-2">
          {/* Formular pentru introducerea datelor */}
          <div className="card">
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
              <Calculator style={{ marginRight: '0.5rem' }} />
              Datele Problemei
            </h2>

            {/* Oferta */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: '#2d3748', fontSize: '1.2rem' }}>
                📦 Oferta (Surse) - Cantitatea disponibilă
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#4a5568', marginBottom: '1rem' }}>
                Introduceți cantitatea de produse disponibilă la fiecare depozit/sursă
              </p>
              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '0.75rem',
                alignItems: 'center'
              }}>
                {problemData.supply.map((value, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem',
                    flex: '1 1 auto',
                    minWidth: '200px'
                  }}>
                    <label style={{ 
                      fontSize: '0.9rem',
                      minWidth: '30px',
                      flexShrink: 0
                    }}>S{index + 1}:</label>
                    <input
                      type="number"
                      value={value}
                      onChange={(e) => handleSupplyChange(index, e.target.value)}
                      style={{ 
                        width: '90px', 
                        padding: '0.6rem', 
                        border: '2px solid #e2e8f0',
                        borderRadius: '6px',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        minHeight: '36px'
                      }}
                      min="0"
                    />
                    {problemData.supply.length > 1 && (
                      <button
                        onClick={() => removeSource(index)}
                        style={{ 
                          background: '#e74c3c', 
                          color: 'white', 
                          border: 'none', 
                          padding: '0.25rem 0.5rem', 
                          borderRadius: '3px',
                          cursor: 'pointer',
                          minHeight: '36px',
                          minWidth: '36px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
                <button onClick={addSource} className="btn" style={{ 
                  padding: '0.5rem 1rem',
                  minHeight: '36px',
                  flex: '0 0 auto'
                }}>
                  + Sursă
                </button>
              </div>
            </div>

            {/* Cererea */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: '#2d3748', fontSize: '1.2rem' }}>
                🎯 Cererea (Destinații) - Cantitatea necesară
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#4a5568', marginBottom: '1rem' }}>
                Introduceți cantitatea de produse necesară la fiecare magazin/destinație
              </p>
              <div style={{ 
                display: 'flex', 
                flexWrap: 'wrap', 
                gap: '0.75rem',
                alignItems: 'center'
              }}>
                {problemData.demand.map((value, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '0.5rem',
                    flex: '1 1 auto',
                    minWidth: '200px'
                  }}>
                    <label style={{ 
                      fontSize: '0.9rem',
                      minWidth: '30px',
                      flexShrink: 0
                    }}>D{index + 1}:</label>
                    <input
                      type="number"
                      value={value}
                      onChange={(e) => handleDemandChange(index, e.target.value)}
                      style={{ 
                        width: '90px', 
                        padding: '0.6rem', 
                        border: '2px solid #e2e8f0',
                        borderRadius: '6px',
                        fontSize: '0.9rem',
                        fontWeight: '500',
                        minHeight: '36px'
                      }}
                      min="0"
                    />
                    {problemData.demand.length > 1 && (
                      <button
                        onClick={() => removeDestination(index)}
                        style={{ 
                          background: '#e74c3c', 
                          color: 'white', 
                          border: 'none', 
                          padding: '0.25rem 0.5rem', 
                          borderRadius: '3px',
                          cursor: 'pointer',
                          minHeight: '36px',
                          minWidth: '36px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        ×
                      </button>
                    )}
                  </div>
                ))}
                <button onClick={addDestination} className="btn" style={{ 
                  padding: '0.5rem 1rem',
                  minHeight: '36px',
                  flex: '0 0 auto'
                }}>
                  + Destinație
                </button>
              </div>
            </div>

            {/* Matricea de costuri */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ marginBottom: '1rem', color: '#2d3748', fontSize: '1.2rem' }}>
                💰 Matricea de Costuri - Costul transportului
              </h3>
              <p style={{ fontSize: '0.9rem', color: '#4a5568', marginBottom: '1rem' }}>
                Introduceți costul transportului de la fiecare sursă la fiecare destinație (ex: lei/tonă, euro/km)
              </p>
              <div className="table-container">
                <table className="table" style={{ fontSize: '0.9rem' }}>
                  <thead>
                    <tr>
                      <th></th>
                      {problemData.demand.map((_, index) => (
                        <th key={index}>D{index + 1}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {problemData.costs.map((row, rowIndex) => (
                      <tr key={rowIndex}>
                        <th>S{rowIndex + 1}</th>
                        {row.map((cost, colIndex) => (
                          <td key={colIndex}>
                            <input
                              type="number"
                              value={cost}
                              onChange={(e) => handleCostChange(rowIndex, colIndex, e.target.value)}
                              style={{ 
                                width: '70px', 
                                padding: '0.4rem', 
                                border: '2px solid #e2e8f0', 
                                borderRadius: '6px',
                                fontSize: '0.85rem',
                                fontWeight: '500',
                                textAlign: 'center',
                                minHeight: '36px'
                              }}
                              min="0"
                            />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Exemplu rapid */}
            <div style={{ 
              background: '#f7fafc', 
              border: '2px solid #e2e8f0', 
              borderRadius: '8px', 
              padding: '1rem', 
              marginBottom: '1.5rem' 
            }}>
              <h4 style={{ color: '#2d3748', marginBottom: '0.5rem', fontSize: '1rem' }}>
                💡 Exemplu rapid:
              </h4>
              <p style={{ fontSize: '0.85rem', color: '#4a5568', marginBottom: '0.5rem' }}>
                Depozit A: 10 tone → Magazine X,Y,Z (costuri: 2,3,1 lei/tonă)
              </p>
              <p style={{ fontSize: '0.85rem', color: '#4a5568' }}>
                Depozit B: 15 tone → Magazine X,Y,Z (costuri: 4,2,3 lei/tonă)
              </p>
            </div>

            <button 
              onClick={solveProblem} 
              className="btn" 
              disabled={loading}
              style={{ width: '100%', padding: '1rem', fontSize: '1.1rem' }}
            >
              {loading ? '🔄 Rezolvă...' : '🚀 Rezolvă Problema'}
            </button>
          </div>

          {/* Rezultatele */}
          <div className="card">
            <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center' }}>
              <BarChart3 style={{ marginRight: '0.5rem' }} />
              Rezultatele
            </h2>

            {loading && (
              <div className="loading">
                <div className="spinner"></div>
                <span style={{ marginLeft: '1rem' }}>Se rezolvă problema...</span>
              </div>
            )}

            {error && (
              <div className="error">
                <strong>Eroare:</strong> {error}
              </div>
            )}

            {result && (
              <div className="results">
                <div className="success">
                  <strong>Soluția optimă găsită!</strong>
                </div>

                <div className="cost-display">
                  Costul total minim: {result.total_cost ? result.total_cost.toFixed(2) : 'N/A'} unități
                </div>

                <div style={{ marginTop: '1.5rem' }}>
                  <h3>Planul de Transport Optim</h3>
                  
                  {/* Legendă pentru culori */}
                  <div style={{ 
                    background: '#f8f9fa', 
                    border: '2px solid #e9ecef', 
                    borderRadius: '8px', 
                    padding: '1rem', 
                    marginBottom: '1rem',
                    fontSize: '0.9rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ 
                          width: '20px', 
                          height: '20px', 
                          backgroundColor: '#d4edda', 
                          border: '2px solid #28a745',
                          borderRadius: '4px'
                        }}></div>
                        <span style={{ color: '#155724', fontWeight: '600' }}>Soluții optime (transport efectiv)</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <div style={{ 
                          width: '20px', 
                          height: '20px', 
                          backgroundColor: '#f8f9fa', 
                          border: '1px solid #dee2e6',
                          borderRadius: '4px'
                        }}></div>
                        <span style={{ color: '#6c757d' }}>Fără transport (0)</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="table-container">
                    <table className="table solution-table">
                      <thead>
                        <tr>
                          <th></th>
                          {result.demand.map((_, index) => (
                            <th key={index}>D{index + 1}</th>
                          ))}
                          <th>Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {result.solution.map((row, rowIndex) => (
                          <tr key={rowIndex}>
                            <th>S{rowIndex + 1}</th>
                            {row.map((value, colIndex) => (
                              <td key={colIndex} style={{ 
                                backgroundColor: value > 0 ? '#d4edda' : '#f8f9fa',
                                fontWeight: value > 0 ? 'bold' : 'normal',
                                color: value > 0 ? '#155724' : '#6c757d',
                                border: value > 0 ? '2px solid #28a745' : '1px solid #dee2e6'
                              }}>
                                {value > 0 ? (typeof value === 'number' ? value.toFixed(2) : value) : '-'}
                              </td>
                            ))}
                            <td style={{ 
                              fontWeight: 'bold',
                              backgroundColor: '#e9ecef',
                              color: '#495057',
                              border: '2px solid #6c757d',
                              fontSize: '1rem'
                            }}>
                              {row.reduce((sum, val) => sum + val, 0).toFixed(2)}
                            </td>
                          </tr>
                        ))}
                        <tr style={{ 
                          fontWeight: 'bold', 
                          backgroundColor: '#e9ecef',
                          border: '2px solid #6c757d'
                        }}>
                          <th style={{ 
                            backgroundColor: '#6c757d',
                            color: 'white',
                            border: '2px solid #495057',
                            fontSize: '1rem'
                          }}>Total</th>
                          {result.demand.map((_, index) => (
                            <td key={index} style={{ 
                              backgroundColor: '#e9ecef',
                              color: '#495057',
                              border: '2px solid #6c757d',
                              fontSize: '1rem'
                            }}>
                              {result.solution.reduce((sum, row) => sum + row[index], 0).toFixed(2)}
                            </td>
                          ))}
                          <td style={{ 
                            backgroundColor: '#6c757d',
                            color: 'white',
                            border: '2px solid #495057',
                            fontSize: '1.1rem',
                            fontWeight: '800'
                          }}>
                            {result.solution.reduce((sum, row) => 
                              sum + row.reduce((rowSum, val) => rowSum + val, 0), 0
                            ).toFixed(2)}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div style={{ marginTop: '1.5rem' }}>
                  <h3>Informații Suplimentare</h3>
                  <div style={{ 
                    background: '#f8f9fa', 
                    border: '2px solid #e9ecef', 
                    borderRadius: '12px', 
                    padding: '1.5rem' 
                  }}>
                    <div className="grid-2" style={{ gap: '1rem' }}>
                      <div style={{ 
                        background: result.balanced ? '#d4edda' : '#fff3cd', 
                        border: `2px solid ${result.balanced ? '#28a745' : '#ffc107'}`,
                        borderRadius: '8px',
                        padding: '1rem',
                        textAlign: 'center'
                      }}>
                        <div style={{ 
                          fontSize: '1.2rem', 
                          fontWeight: '700',
                          color: result.balanced ? '#155724' : '#856404',
                          marginBottom: '0.5rem'
                        }}>
                          {result.balanced ? '✅' : '⚠️'}
                        </div>
                        <div style={{ fontSize: '0.9rem', fontWeight: '600', color: '#495057' }}>
                          Problema echilibrată
                        </div>
                        <div style={{ 
                          fontSize: '1.1rem', 
                          fontWeight: '700',
                          color: result.balanced ? '#155724' : '#856404'
                        }}>
                          {result.balanced ? 'Da' : 'Nu'}
                        </div>
                      </div>
                      
                      <div style={{ 
                        background: '#d1ecf1', 
                        border: '2px solid #17a2b8',
                        borderRadius: '8px',
                        padding: '1rem',
                        textAlign: 'center'
                      }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#0c5460', marginBottom: '0.5rem' }}>
                          🔄
                        </div>
                        <div style={{ fontSize: '0.9rem', fontWeight: '600', color: '#495057' }}>
                          Iterații algoritm
                        </div>
                        <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#0c5460' }}>
                          {result.iterations || 'N/A'}
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid-2" style={{ gap: '1rem', marginTop: '1rem' }}>
                      <div style={{ 
                        background: '#e2e3e5', 
                        border: '2px solid #6c757d',
                        borderRadius: '8px',
                        padding: '1rem',
                        textAlign: 'center'
                      }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#495057', marginBottom: '0.5rem' }}>
                          📦
                        </div>
                        <div style={{ fontSize: '0.9rem', fontWeight: '600', color: '#495057' }}>
                          Total ofertă
                        </div>
                        <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#495057' }}>
                          {result.supply.reduce((sum, val) => sum + val, 0)}
                        </div>
                      </div>
                      
                      <div style={{ 
                        background: '#e2e3e5', 
                        border: '2px solid #6c757d',
                        borderRadius: '8px',
                        padding: '1rem',
                        textAlign: 'center'
                      }}>
                        <div style={{ fontSize: '1.2rem', fontWeight: '700', color: '#495057', marginBottom: '0.5rem' }}>
                          🎯
                        </div>
                        <div style={{ fontSize: '0.9rem', fontWeight: '600', color: '#495057' }}>
                          Total cerere
                        </div>
                        <div style={{ fontSize: '1.1rem', fontWeight: '700', color: '#495057' }}>
                          {result.demand.reduce((sum, val) => sum + val, 0)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Secțiunea de export a fost eliminată */}
              </div>
            )}

            {!loading && !error && !result && (
              <div style={{ 
                textAlign: 'center', 
                color: '#4a5568', 
                padding: '2rem',
                background: '#f7fafc',
                border: '2px dashed #e2e8f0',
                borderRadius: '8px'
              }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📊</div>
                <h3 style={{ color: '#2d3748', marginBottom: '1rem' }}>
                  Așteptând datele problemei...
                </h3>
                <p style={{ fontSize: '1rem', lineHeight: '1.5' }}>
                  Completează formularul din stânga cu oferta, cererea și costurile,<br/>
                  apoi apasă <strong>"Rezolvă Problema"</strong> pentru a vedea soluția optimă.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
