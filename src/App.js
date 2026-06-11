import './App.css';
import React from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter, Routes, Route } from 'react-router';

const App = ()=> {
  const pageSize = 6
  const apiKey = process.env.REACT_APP_NEWS_API
    return (
      <BrowserRouter>
        <>
          <Navbar />
          <div className='container my-3'>
            <Routes>
              <Route exact path='/' element={<News apiKey={apiKey} country='us' key='general' category='general' pageSize={pageSize} />} />
              <Route exact path='/business' element={<News apiKey={apiKey} country='us' key='business' category='business' pageSize={pageSize} />} />
              <Route exact path='/entertainment' element={<News apiKey={apiKey} country='us' key='entertainment' category='entertainment' pageSize={pageSize} />} />
              <Route exact path='/health' element={<News apiKey={apiKey} country='us' key='health' category='health' pageSize={pageSize} />} />
              <Route exact path='/science' element={<News apiKey={apiKey} country='us' key='science' category='science' pageSize={pageSize} />} />
              <Route exact path='/sports' element={<News apiKey={apiKey} country='us' key='sports' category='sports' pageSize={pageSize} />} />
              <Route exact path='/technology' element={<News apiKey={apiKey} country='us' key='technology' category='technology' pageSize={pageSize} />} />
            </Routes>
          </div>
        </>
      </BrowserRouter>
    )
}

export default App;