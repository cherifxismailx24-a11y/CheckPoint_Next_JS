import Link from "next/link"

const Users = async () => {

    const res = await fetch('https://jsonplaceholder.typicode.com/users', {
        cache : 'force-cache'
    })

    const users = await res.json()

    return (
        <div>
            <h1>List of Users</h1>
        
            {
                users.map((el, i, t)=> <Link href={`/Users/${el.id}`} key={el.id}> <h2> {el.name} </h2> </Link>)
            }
        </div>
    )
}

export default Users