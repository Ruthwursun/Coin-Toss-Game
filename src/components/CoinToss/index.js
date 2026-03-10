import {Component} from 'react'
import './index.css'
class CoinToss extends Component {
  state = {
    isHead :true,
    totalScore:0,
    totalHead:0,
    totalTails:0
  }
  onClickTossCoin = () =>{
    const tossResult = Math.floor(Math.random() * 2)
    if(tossResult ===0){
      this.setState(prevState =>({
        isHead:true,
        totalScore:prevState.totalScore+1,
        totalHead:prevState.totalHead+1,
      }))
    }else if(tossResult === 1){
      this.setState(prevState =>({
        isHead:false,
        totalScore:prevState.totalScore+1,
        totalTails:prevState.totalTails+1
      }))
    }
  }
  render() {
    const{isHead, totalScore, totalHead, totalTails} = this.state
    const srcImg = isHead ? 'https://assets.ccbp.in/frontend/react-js/heads-img.png':'https://assets.ccbp.in/frontend/react-js/tails-img.png'
    return (
      <div className="app-container">
        <div className="coin-toss-container">
          <div className="header-container">
            <h1 className="game-heading">Coin Toss Game</h1>
            <p className="game-sub-heading">Heads (or) Tails</p>
          </div>
          <div className="img-container">
            <img
              src={srcImg}
              alt="toss result"
              className="heads-tail-img"
            />
          </div>
          <div className="toss-coin-button-container">
            <button
              className="toss-coin-button"
              type="button"
              onClick={this.onClickTossCoin}
            >
              Toss Coin
            </button>
          </div>
          <div className="scores-container">
            <div className="total-scores-container">
              <p className="score-status">Total:{totalScore}</p>
            </div>
            <div className="total-scores-container">
              <p className="score-status">Heads:{totalHead}</p>
            </div>
            <div className="total-scores-container">
              <p className="score-status">Tails:{totalTails}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
export default CoinToss
