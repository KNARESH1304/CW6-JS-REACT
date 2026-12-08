import React, { Component } from 'react';

/**
 * Counter
 * Demonstrates state + events. State is initialized in the constructor
 * (count: 5) and only changed through setState().
 */
class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 5,
    };
  }

  // Functional setState: safe even if React batches several clicks together.
  incrementCount = () => {
    this.setState((previous) => ({
      count: previous.count + 1,
    }));
  };

  render() {
    return (
      <div className="counter">
        <p className="counter-value" aria-live="polite" aria-atomic="true">
          {this.state.count}
        </p>
        <button type="button" className="btn btn-primary" onClick={this.incrementCount}>
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;
