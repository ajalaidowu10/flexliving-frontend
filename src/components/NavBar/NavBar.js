import React, { useState } from 'react';

const NavBar = ({ userData, onSearch, onSignIn, onSignOut  }) => {
	const [searchText, setSearchText] = useState('');

	const handleChange = (e) => {
		setSearchText(e.target.value);
		onSearch(e.target.value);
	};

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <a className="navbar-brand" href="#">Flex Living</a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
		<div className="d-flex me-auto ms-3">
			{
				userData && (
					<form>
						<input
						className="form-control me-2"
						type="search"
						placeholder="Filter by channel"
						value={searchText}
						onChange={handleChange}
						/>
					</form>
				)
			}
			
		</div>
          

          {userData ? (
            <div className="d-flex align-items-center">
              <span className="navbar-text me-3">{userData.username}</span>
              <button className="btn btn-outline-light btn-sm" onClick={onSignOut}>Sign Out</button>
            </div>
          ) : (
            <button className="btn btn-outline-light btn-sm" onClick={onSignIn}>Sign In</button>
          )}
        </div>
      </div>
    </nav>
  );

}

export default NavBar;