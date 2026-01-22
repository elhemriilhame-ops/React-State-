// App.js
import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor(props) {
    super(props);
    // Initialize state
    this.state = {
      person: {
        fullName: "Jon Snow",
        bio: "Knows nothing but brave at heart.",
        imgSrc: "https://upload.wikimedia.org/wikipedia/en/3/30/Jon_Snow_Season_8.png",
        profession: "King in the North"
      },
      show: false,
      secondsSinceMount: 0
    };
  }

  // Toggle the 'show' state
  toggleShow = () => {
    this.setState({ show: !this.state.show });
  }

  // Lifecycle: runs after component is mounted
  componentDidMount() {
    // Start interval to count seconds since mount
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        secondsSinceMount: prevState.secondsSinceMount + 1
      }));
    }, 1000);
  }

  // Lifecycle: cleanup interval when component unmounts
  componentWillUnmount() {
    clearInterval(this.interval);
  }

  render() {
    const { person, show, secondsSinceMount } = this.state;

    return (
      <div className="App">
        <h1>React Class Component with State</h1>
        <button onClick={this.toggleShow}>
          {show ? "Hide Profile" : "Show Profile"}
        </button>

        {show && (
          <div className="profile">
            <h2>{person.fullName}</h2>
            <img src={person.imgSrc} alt={person.fullName} width="200" />
            <p>{person.bio}</p>
            <p><strong>Profession:</strong> {person.profession}</p>
          </div>
        )}

        <p>Seconds since component mounted: {secondsSinceMount}</p>
      </div>
    );
  }
}

export default App;

