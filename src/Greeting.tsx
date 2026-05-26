import React from 'react';

// Step 1: Define the props shape so TypeScript knows that name must be a string.
type GreetingProps = {
  name: string;
};

// Step 2: Type the functional component with React.FC and pass the typed props.
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
