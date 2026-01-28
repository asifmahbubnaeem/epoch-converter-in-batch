import { useState, useRef } from 'react'
import Papa from 'papaparse'
import { format } from 'date-fns'
import { Upload, FileText, AlertCircle } from 'lucide-react'

const EpochToDate = () => {
    const [inputText, setInputText] = useState('')
    const [results, setResults] = useState([])
    const [error, setError] = useState('')
    const fileInputRef = useRef(null)

    const convertEpoch = (epoch) => {
        try {
            if (!epoch) return null
            // Handle both seconds and milliseconds
            let timestamp = Number(epoch)
            if (isNaN(timestamp)) return { original: epoch, error: 'Invalid Number' }

            // Guess if it's seconds or milliseconds (if < 100 billion, assume seconds)
            if (timestamp < 100000000000) {
                timestamp *= 1000
            }

            const date = new Date(timestamp)
            return {
                original: epoch,
                local: format(date, 'yyyy-MM-dd HH:mm:ss'),
                utc: date.toISOString().replace('T', ' ').substring(0, 19),
                timestamp: timestamp
            }
        } catch (err) {
            return { original: epoch, error: 'Invalid Date' }
        }
    }

    const handleTextConvert = () => {
        setError('')
        if (!inputText.trim()) {
            setResults([])
            return
        }

        const lines = inputText.split('\n').filter(line => line.trim() !== '')
        const converted = lines.map(line => convertEpoch(line.trim()))
        setResults(converted)
    }

    const handleFileUpload = (event) => {
        setError('')
        const file = event.target.files[0]
        if (!file) return

        Papa.parse(file, {
            complete: (results) => {
                const flatData = results.data.flat().filter(item => item)
                const converted = flatData.map(item => convertEpoch(item))
                setResults(converted)
            },
            error: (err) => {
                setError('Error parsing CSV: ' + err.message)
            }
        })
    }

    return (
        <div className="card">
            <h2>Epoch to Date Converter</h2>

            <div className="input-group">
                <label>Enter Epoch Timestamps (one per line):</label>
                <textarea
                    rows="5"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="1672531200&#10;1704067200"
                />
                <button onClick={handleTextConvert} style={{ marginTop: '1rem' }}>
                    Convert Text
                </button>
            </div>

            <div className="divider">OR</div>

            <div className="upload-group">
                <input
                    type="file"
                    accept=".csv,.txt"
                    ref={fileInputRef}
                    onChange={handleFileUpload}
                    style={{ display: 'none' }}
                />
                <button
                    className="secondary"
                    onClick={() => fileInputRef.current.click()}
                >
                    <Upload size={18} style={{ marginRight: '8px', verticalAlign: 'text-bottom' }} />
                    Upload CSV / Text File
                </button>
            </div>

            {error && (
                <div className="error-message">
                    <AlertCircle size={18} /> {error}
                </div>
            )}

            {results.length > 0 && (
                <div className="results-container">
                    <h3>Results</h3>
                    <div className="table-responsive">
                        <table>
                            <thead>
                                <tr>
                                    <th>Original</th>
                                    <th>Local Time</th>
                                    <th>UTC Time</th>
                                </tr>
                            </thead>
                            <tbody>
                                {results.map((res, index) => (
                                    <tr key={index}>
                                        <td>{res.original}</td>
                                        {res.error ? (
                                            <td colSpan="2" className="error-text">{res.error}</td>
                                        ) : (
                                            <>
                                                <td>{res.local}</td>
                                                <td>{res.utc}</td>
                                            </>
                                        )}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <button
                        className="secondary small"
                        onClick={() => setResults([])}
                        style={{ marginTop: '1rem' }}
                    >
                        Clear Results
                    </button>
                </div>
            )}
        </div>
    )
}

export default EpochToDate
