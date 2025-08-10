// function Logout() {
//   const handleLogout = () => {
//     localStorage.removeItem('token'); // ama wixii user data ah
//     window.location.href = '/login'; // redirect login page
//   };

//   return <button onClick={handleLogout}>Logout</button>;
// }

// export default Logout;
function Logout() {
  const handleLogout = () => {
    // Tirtir xogta session/token/localStorage
    localStorage.removeItem('token');  // Haddii token ku jiro localStorage
    // Ama localStorage.clear(); si guud
    
    // U gudub bogga login ama homepage
    window.location.href = '/login';  // Halka aad rabto in userku tago ka dib logout
  };

  return (
    <button onClick={handleLogout}>
      Logout
    </button>
  );
}
e