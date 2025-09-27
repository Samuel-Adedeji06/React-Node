import React from 'react'
import { Link } from 'react-router-dom'

// let navBar = {display: 'flex', gap: "50px", justifyContent: "space-around", backgroundColor: "grey"}
// let borderNav = {border: "1px solid black"}
// let ul = {display: 'flex', gap: "70px", listStyle: 'none'}

const NavBar = () => {
  return (
    <div>
      <nav class="navbar navbar-expand-lg bg-body-tertiary mb-3">
        <div class="container-fluid">
            <h3><a class="navbar-brand" href="/" style={{paddingLeft: "100px"}}>HOME</a></h3>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavAltMarkup"
                aria-controls="navbarNavAltMarkup" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNavAltMarkup" className='d-flex justify-content-end' style={{marginRight: "150px", gap: "50%"}}>
                <div class="navbar-nav">
                    <h6><a class="nav-link" href="/dashboard">Dashboard</a></h6>
                    <h6><a class="nav-link" href="/note">Note</a></h6>
                    <h6><a class="nav-link" href="/about">About</a></h6>
                </div>
            </div>
        </div>
      </nav>
    </div>
  )
}





export default NavBar