import "./Hero.css"
export default function Hero(){
    return(
        <section className="hero-section">
            <div className="hero-text">
                <h1 className="hero-title">BEM-VINDO ao</h1>
                <h2 className="hero-subtitle">Quintilianos` Cakes</h2>
                <h2 className="hero-phrase">
                    Nada como um doce caseiro para a adoçar a vida
                </h2>
                <p className="hero-description">
                Nossos bolos de pote sao feitos com ingredientes selecionados,
                muito carinho e aquele sabor inresistivel que conquista a cada 
                colherada
                </p>
            </div>
            <div>
                <img src="bolo.png" alt="bolo/torta"/>

            </div>
        </section>
    )
}