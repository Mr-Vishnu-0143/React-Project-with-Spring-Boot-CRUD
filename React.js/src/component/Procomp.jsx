function Procomp(props){
    console.log(props);
    return(
        <>
        <h2>
            {props.msg}
        </h2>
        <p>{props.msg1}</p>
        </>
    )

}
export default Procomp;