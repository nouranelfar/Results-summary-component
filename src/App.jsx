import './App.scss';
import { useState, useEffect } from "react";

function App() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

      async function loadData() {

          try {

              const result = await fetch("/data.json");

              if (!result.ok) {
                  throw new Error("Failed to load data");
              }

              const jsonData = await result.json();

              setData(jsonData);

          } catch (err) {

              setError(err.message);

          } finally {

              setLoading(false);

          }
      }

      loadData();

  }, []);

  if (loading) {
      return <div className="loading"></div>;
  }

  if (error) {
      return <p className='error'>{error}</p>;
  }

  return (
    <main>

      <div className="cardContainer">
        <div className="section_one">
          <p className="section-title">Your Result</p>
          <div className="result">
            <h1>76</h1>
            <p>of 100</p>
          </div>
          <h2>Great</h2>
          <p>You scored higher than 65% of the people who have taken these tests.</p>
        </div>

        <div class="section_two">
            <h3>Summary</h3>
            <div className="summary-content">

              {data.map((item) => (

              <div className="summary-item">
                <div className="summary-item-header">
                  <img className="summary-img" src={item.icon} width="20" height="20" alt=""></img>
                  <h4 className="summary-title">{item.category}</h4>
                </div>
                <p><span className="summary-score">{item.score}</span> / 100</p>
              </div>

              ))}


              
            </div>

            <button type="button" className="continue">Continue</button>
        </div>

      </div>
    </main>
  )
}

export default App
