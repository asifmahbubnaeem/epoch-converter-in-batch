import { useState, useRef } from 'react'
import Papa from 'papaparse'
import { Upload, AlertCircle } from 'lucide-react'

const DateToEpoch = () => {
    const [inputText, setInputText] = useState('')
    const [results, setResults] = useState([])
    const [error, setError] = useState('')
    const fileInputRef = useRef(null)

    const convertDate = (dateString) => {
        try {
            if (!dateString) return null
            const date = new Date(dateString)

            if (isNaN(date.getTime())) {
                return { original: dateString, error: 'Invalid Date Format' }
            }

            const timestamp = date.getTime()
            return {
                original: dateString,
                milliseconds: timestamp,
                seconds: Math.floor(timestamp / 1000)
            }
        } catch (err) {
            return { original: dateString, error: 'Error Parsing Date' }
        }
    }

    const handleTextConvert = () => {
        setError('')
        if (!inputText.trim()) {
            setResults([])
            return
        }

        const lines = inputText.split('\n').filter(line => line.trim() !== '')
        const converted = lines.map(line => convertDate(line.trim()))
        setResults(converted)
    }

    const handleFileUpload = (event) => {
        setError('')
        const file = event.target.files[0]
        if (!file) return

        Papa.parse(file, {
            complete: (results) => {
                const flatData = results.data.flat().filter(item => item)
                const converted = flatData.map(item => convertDate(item))
                setResults(converted)
            },
            error: (err) => {
                setError('Error parsing CSV: ' + err.message)
            }
        })
    }

    return (
        <div className="card">
            <h2>Date to Epoch Converter</h2>

            <div className="input-group">
                <label>Enter Dates (one per line, e.g., "2023-01-01 12:00:00"):</label>
                <textarea
                    rows="5"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="2023-01-01 12:00:00&#10;Jan 1, 2023"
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
                                    <th>Epoch (ms)</th>
                                    <th>Epoch (sec)</th>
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
                                                <td><code>{res.milliseconds}</code></td>
                                                <td><code>{res.seconds}</code></td>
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

export default DateToEpoch
