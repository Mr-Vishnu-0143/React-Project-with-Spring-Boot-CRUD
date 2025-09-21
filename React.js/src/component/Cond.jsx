function Cond(props){
    return(
        <>
        {
            props.isLoggedin ?
            

            (
                <div>Welcome back!!</div>

            ):(
            <div>Please Login</div>
        )
        }
        
        </>
    )
}

export default Cond;