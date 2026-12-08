import React, { Component } from 'react';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

// Produce data. Every record has a stable, unique `id` used as the React key.
const produce = [
  { id: 'p1', name: 'Apple', type: 'Fruit' },
  { id: 'p2', name: 'Pineapple', type: 'Fruit' },
  { id: 'p3', name: 'Banana', type: 'Fruit' },
  { id: 'p4', name: 'Strawberry', type: 'Fruit' },
  { id: 'p5', name: 'Mango', type: 'Fruit' },
  { id: 'p6', name: 'Orange', type: 'Fruit' },
  { id: 'p7', name: 'Grapes', type: 'Fruit' },
  { id: 'p8', name: 'Broccoli', type: 'Vegetable' },
  { id: 'p9', name: 'Carrot', type: 'Vegetable' },
  { id: 'p10', name: 'Spinach', type: 'Vegetable' },
  { id: 'p11', name: 'Tomato', type: 'Vegetable' },
  { id: 'p12', name: 'Cucumber', type: 'Vegetable' },
  { id: 'p13', name: 'Pepper', type: 'Vegetable' },
];

/**
 * App
 * Root component that wires everything together.
 */
class App extends Component {
  render() {
    return (
      <main className="app">
        <header className="app-header">
          <HelloWorld />
          <p className="app-subtitle">CW-06 · JavaScript · React</p>
        </header>

        <section className="card-panel" aria-labelledby="counter-heading">
          <h2 id="counter-heading">Counter</h2>
          <Counter />
        </section>

        <section className="card-panel">
          <FilteredList items={produce} />
        </section>
      </main>
    );
  }
}

export default App;
