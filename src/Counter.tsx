import React, { Component } from 'react';

// Step 1: Define an empty props type because this component does not receive props.
type CounterProps = Record<string, never>;

// Step 2: Define the state shape so TypeScript knows count is always a number.
type CounterState = {
  count: number;
};

// Step 3: Pass the props and state types to Component.
class Counter extends Component<CounterProps, CounterState> {
  state: CounterState = {
    count: 0,
  };

  // Step 4: Type the method as void because it only updates state and returns nothing.
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
