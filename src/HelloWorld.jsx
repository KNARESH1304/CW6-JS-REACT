import React, { Component } from 'react';

/**
 * HelloWorld
 * A small, reusable class component that renders text with JSX.
 * An optional `name` prop lets other screens reuse it (defaults to "World").
 */
class HelloWorld extends Component {
  render() {
    const { name } = this.props;
    return <h1 className="hello-title">Hello {name}!</h1>;
  }
}

HelloWorld.defaultProps = {
  name: 'World',
};

export default HelloWorld;
