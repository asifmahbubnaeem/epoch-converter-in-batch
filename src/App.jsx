import { useState } from 'react'
import EpochToDate from './components/EpochToDate'
import DateToEpoch from './components/DateToEpoch'
import './index.css'

function App() {
  const [activeTab, setActiveTab] = useState('epochToDate')

  return (
    <div className="app-container">
      <h1>Epoch Converter</h1>
      
      <div className="tab-container">
        <button 
          className={`tab ${activeTab === 'epochToDate' ? 'active' : ''}`}
          onClick={() => setActiveTab('epochToDate')}
        >
          Epoch to Date
        </button>
        <button 
          className={`tab ${activeTab === 'dateToEpoch' ? 'active' : ''}`}
          onClick={() => setActiveTab('dateToEpoch')}
        >
          Date to Epoch
        </button>
      </div>

      <div className="content-container">
        {activeTab === 'epochToDate' ? <EpochToDate /> : <DateToEpoch />}
      </div>
    </div>
  )
}

export default App
