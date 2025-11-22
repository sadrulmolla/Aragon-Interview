import React from 'react';
import './Header.css'; // Assuming you will create a CSS file for styling

const Header = () => {
    return (
        <header className="header">
            <h1 className="header-title">Boards and Tasks</h1>
            <nav className="header-nav">
                <ul>
                    <li><a href="/">Dashboard</a></li>
                    <li><a href="/boards">Boards</a></li>
                    <li><a href="/tasks">Tasks</a></li>
                </ul>
            </nav>
        </header>
    );
};

export default Header;