import React, { Component } from 'react';
import './App.css';
import NavBar from './components/NavBar/NavBar';
import PropertyList from './components/PropertyList/PropertyList';
import PropertyReview from './components/PropertyReview/PropertyReview';
import ParticlesContainer from './components/ParticlesContainer/ParticlesContainer';
import Signin from './components/Signin/Signin';
import Signup from './components/Signup/Signup';

const flexliving_backend = 'http://localhost:3000';

const initState = {
  input: '',
  reviews: [],
  review: null,
  filter: '',
  route: 'signin',
  isSignedIn: false,
  userData: null
};

class App extends Component {
  constructor() {
    super();
    this.state = initState;
  }

  // === Search handler ===
  onSearch = (text) => {
    this.setState({ filter: text });
  };

  onSignIn = () => {
    this.onRouteChange('signin');
  }

  onSignOut = () => {
    this.onRouteChange('signout');
  }

  // === Toggle approval ===
  toggleApproval = (id) => {
    this.setState(prevState => ({
      reviews: prevState.reviews.map(r =>
        r.id === id ? { ...r, approved: !r.approved } : r
      )
    }));
  };

  // === Select a review for details ===
  selectReview = (review) => {
    this.setState({ review });
  };

  // === Handle route changes ===
  onRouteChange = (route, data = null) => {
    if (route === 'signout') {
      this.setState(initState);
      route = 'signin';
    } else if (route === 'home') {
      fetch(`${flexliving_backend}/api/reviews/hostaway`)
        .then(res => res.json())
        .then(result => {
          this.setState({ reviews: result.data });
        });
      this.setState({ isSignedIn: true, userData: data });
    }
    this.setState({ route });
  };

  render() {
    const { reviews, review, route, isSignedIn, userData, filter } = this.state;

    // filter reviews
    const filteredReviews = reviews.filter(r =>
      !filter || r.channel.toLowerCase().includes(filter.toLowerCase())
    );

    return (
      <div className="App">
        <ParticlesContainer />
        <NavBar
          onSignIn={this.onSignIn}
          onSignOut={this.onSignOut}
          userData={userData}
          onSearch={this.onSearch}
        />

        {route === 'home' ? (
          <div className="container mt-4">
            <div className="row">
              <div className="col-md-6">
                <PropertyList
                  properties={filteredReviews}
                  onSelect={this.selectReview}
                  onToggleApproval={this.toggleApproval}
                />
              </div>
              <div className="col-md-6">
                {review && <PropertyReview review={review} />}
              </div>
            </div>
          </div>
        ) : route === 'signin' ? (
          <Signin onRouteChange={this.onRouteChange} />
        ) : (
          <Signup onRouteChange={this.onRouteChange} />
        )}
      </div>
    );
  }
}

export default App;
