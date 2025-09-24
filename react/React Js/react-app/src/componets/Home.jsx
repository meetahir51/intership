import React from 'react'
import styles from './Home.module.css'

function Home() {
  return (
    <div>
   <table className='center'>
        <tr className='green'>
            <td colSpan={2}>Personal information</td>
            <td rowSpan={2}>Department</td>
            <td rowSpan={2}>Status</td>
        </tr>

        <tr className='green'>
            <td>Name</td>
            <td>Email</td>
        </tr>

        <tr>
            <td>John Doe</td>
            <td>Johan@example.com</td>
            <td rowSpan={2}>Engineering</td>
            <td>Active</td>
        </tr>

        <tr>
            <td className='new'>Jane smith</td>
            <td className='new'>Jane@example.com</td>
            <td className='new'>Active</td>
        </tr>

        <tr>
            <td colSpan={2}><span className='font'>Mike Johnson(manager)</span></td>
            <td>Management</td>
            <td>Active</td>
        </tr>

       

   </table>
   </div>
  )
}

export default Home
