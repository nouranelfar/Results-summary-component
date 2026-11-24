import './App.scss'

function App() {

  return (
    <main>

      <div class="cardContainer">
        <div class="section_one">
          <p class="section-title">Your Result</p>
          <div class="result">
            <h1>76</h1>
            <p>of 100</p>
          </div>
          <h2>Great</h2>
          <p>You scored higher than 65% of the people who have taken these tests.</p>
        </div>

        


        <div class="section_two">
            <h3>Summary</h3>
            <div class="summary-content">
              <div class="summary-item">
                <div class="summary-item-header">
                  <img class="summary-img" src="" width="20" height="20" alt="reaction icon"></img>
                  <h4 class="summary-title"></h4>
                </div>
                <p><span class="summary-score"></span> / 100</p>
              </div>

              <div class="summary-item">
                <div class="summary-item-header">
                  <img class="summary-img" src="" width="20" height="20" alt="memory icon"></img>
                  <h4 class="summary-title"></h4>
                </div>
                <p><span class="summary-score"></span> / 100</p>
              </div>

              <div class="summary-item">
                <div class="summary-item-header">
                  <img class="summary-img" src="" width="20" height="20" alt="verbal icon"></img>
                  <h4 class="summary-title"></h4>
                </div>
                <p><span class="summary-score"></span> / 100</p>
              </div>

              <div class="summary-item">
                <div class="summary-item-header">
                  <img class="summary-img" src="" width="20" height="20" alt="visual icon"></img>
                  <h4 class="summary-title"></h4>
                </div>
                <p><span class="summary-score"></span> / 100</p>
              </div>
            </div>

            <button type="button" class="continue">Continue</button>
        </div>
      </div>
    </main>
  )
}

export default App
