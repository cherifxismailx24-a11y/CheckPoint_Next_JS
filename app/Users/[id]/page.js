const Profile = async ({params}) => {

    const { id } = await params
    
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`)

    const user = await res.json()
    
    return (
        <div>
            <h1>User Profile Page</h1>
            <h2>{user.name}</h2>
            <h3>{user.username}</h3>
        </div>
    )
}

export default Profile