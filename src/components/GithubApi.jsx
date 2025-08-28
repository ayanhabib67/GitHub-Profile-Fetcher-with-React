import React from 'react'
import axios from "axios";
import { useState } from 'react';
import styles from "./GithubApi.module.css";


function GithubApi() {
 
let [apiData ,setApiData] =useState({})  
let [username,setUsername] =useState("") 
 
 let fatchApi = async ()=>{

let responce = await axios.get(
    `https://api.github.com/users/${username}`
  );


console.log("response", responce.data);
  setApiData({...responce.data})

console.log(apiData);
setUsername("")

 }
 

 
 
 
 return (
  <div className={styles.container}>
    <div className={styles.searchBox}>
      <input
        type="text"
        placeholder="Enter GitHub Username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        className={styles.input}
      />
      <button onClick={fatchApi} className={styles.button}>
        Get Profile
      </button>
    </div>

    {apiData.login && (
      <div className={styles.card}>
        <img
          src={apiData.avatar_url}
          alt={apiData.name}
          className={styles.avatar}
        />

        <h1 className={styles.username}>{apiData.name}</h1>
        <p className={styles.bio}>{apiData.bio || "No bio available"}</p>

        <div className={styles.infoGrid}>
          <p><strong>Company:</strong> {apiData.company || "N/A"}</p>
          <p><strong>Followers:</strong> {apiData.followers}</p>
          <p><strong>Following:</strong> {apiData.following}</p>
          <p><strong>Public Repos:</strong> {apiData.public_repos}</p>
          <p><strong>Created At:</strong> {new Date(apiData.created_at).toDateString()}</p>
        </div>

        <a href={apiData.html_url} target="_blank" rel="noreferrer" className={styles.profileBtn}>
          View on GitHub
        </a>
      </div>
    )}
  </div>
);
}

export default GithubApi
