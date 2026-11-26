import { useState } from "react";

const Formulario = () => {
    // Criando os estados para os campos do formulário
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")

    // Função que trata a submissão do formulario
    const handleSubmit = (evento) => {
        // Evitando o comportamento padrão do formulário que é ser recarregado
        console.log("O formulário foi enviado!")
    }

    return (
        <>
            <h1>Cadastro de Usuário</h1>
            <br />
            { /* função handleSubmit (tratar submissão do formulario ) */ }
            { /*onChage - quando o valor do input mudar, pegue um novo valor (evento.traget.value) e atualize o estado com esse valor */ }

            <form onSubmit= {handleSubmit} >
                <input type="text" placeholder="Digite seu nome..." onChange={(evento) => setNome(evento.target.value)} value={nome}/>
                <br />
                <input type="email" placeholder="Digite seu email..." onChange={(evento) => setEmail(evento.target.value)} value={email}/>
                <br />
                <input type="password" placeholder="Digite sua senha..." onChange={(evento) => setSenha(evento.target.value)} value={senha}/>
                <br /><br />
                <button type="submit">Cadastrar</button>

            </form>
            <h4>Chamando os estados para enxergar seus valores</h4>
            <p>{nome}</p>
            <p>{email}</p>
            <p>{senha}</p>
        </>
    );
};

export default Formulario;