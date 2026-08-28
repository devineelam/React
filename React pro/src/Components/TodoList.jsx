import React, { Component } from 'react';

export default class TodoList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      todos: [],
      taskInput: ''
    };
  }

  handleInputChange = (e) => {
    this.setState({ taskInput: e.target.value });
  };

  handleAddTask = (e) => {
    e.preventDefault();
    if (!this.state.taskInput.trim()) return;

    this.setState((prevState) => ({
      todos: [...prevState.todos, { id: Date.now(), text: prevState.taskInput }],
      taskInput: ''
    }));
  };

  handleDeleteTask = (id) => {
    this.setState((prevState) => ({
      todos: prevState.todos.filter((todo) => todo.id !== id)
    }));
  };

  render() {
    return (
      <div style={{ padding: '20px', maxWidth: '400px' }}>
        <h2>3. Class Component Todo List</h2>
        <form onSubmit={this.handleAddTask} style={{ display: 'flex', gap: '10px' }}>
          <input
            type="text"
            value={this.state.taskInput}
            onChange={this.handleInputChange}
            placeholder="Enter a task..."
            style={{ padding: '8px', flex: 1 }}
          />
          <button type="submit" style={{ padding: '8px 16px' }}>Add</button>
        </form>

        <ul style={{ marginTop: '20px', paddingLeft: '20px' }}>
          {this.state.todos.map((todo) => (
            <li key={todo.id} style={{ marginBottom: '8px' }}>
              {todo.text}{' '}
              <button
                onClick={() => this.handleDeleteTask(todo.id)}
                style={{ marginLeft: '10px', color: 'red', cursor: 'pointer' }}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </div>
    );
  }
}