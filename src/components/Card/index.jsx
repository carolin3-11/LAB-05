import styles from './styles.module.css'
function Card (props){

    return(
        <>
            <div className={styles.container}>
                <div>
                <img src={props.book} alt={props.title} className={styles.book} />
                <h2 className={styles.title}>{props.title}</h2>
                <p className ={styles.autor}>{props.autor}</p>
                <p> Quantidade={props.quant} unidades </p>
                <p className ={styles.description}>{props.description} 
                
                     </p>
                <button className={styles.button}>{props.texto}</button>
                </div>

            </div>
 </>
    )
}
export default Card