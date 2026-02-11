import { NavLink, Outlet } from 'react-router-dom';

function Home({ count, setCount, size1, size2 }) {
    const myfunc = () => {
        alert('WHY DID YOU CLICK ME');
    };
    const size =
        count === 2 ? size1 :
            count > 2 ? size2 :
                null;

    if (count < 2) {
        return (
            <div>
                <button className="button button-primary" onClick={() => setCount(count + 1)}>
                    Count Increase
                </button>
                <button className="button button-decrease" onClick={() => setCount(count - 1)}>
                    Count decrease
                </button>
                <p>Count: {count}</p>
                <p>Please count until at least 2</p>
                <button className="button button-primary" onClick={myfunc}>Don't click me</button>
            </div>
        );
    }

    return (

        <>
            <h1 style={{ color: '#e24949' }}>
                Welcome,{size ? ` ${size}` : ""} fan!
            </h1>
            <button className="button button-primary" onClick={() => setCount(count + 1)}>
                Count Increase
            </button>
            <button className="button button-decrease" onClick={() => setCount(count - 1)}>
                Count decrease
            </button>
            <p>Count: {count}</p>
            <nav style={{ marginBottom: '20px' }}>
                <NavLink to="/list">Crew List</NavLink>
                <NavLink to="form" > Who do you like?</NavLink>
            </nav>
            <Outlet />
        </>
    );
}

export default Home;
