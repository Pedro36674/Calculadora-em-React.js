import { useState } from "react";

export function Botao() {
    const [contas, setContas] = useState('');

    const sinais = ['+', '-', '*', '/', '.'];
    // Esta variável avisa se o que está na tela é um resultado final
    const [limparNaProxima, setLimparNaProxima] = useState(false);

    function sanitizeInput(value) {
        return value.replace(/[^0-9+\-*/.]/g, '');
    }

    function handleChange(e) {
        const novoValor = sanitizeInput(e.target.value);
        setContas(novoValor);
        setLimparNaProxima(false); // Se o usuário editou manualmente, não é mais um "resultado pronto"
    }

    function handleKeyDown(e) {
        if (e.key === 'Enter') {
            handleEqual();
            return;
        }
        
        if (e.key.length === 1 && !/[0-9+\-*/.]/.test(e.key)) {
            e.preventDefault();
        }
    }

    function handleClick(e) {
        const valorDigitado = e.target.value;

        // Se a tela mostra um resultado e você clica em um NÚMERO, ela limpa.
        // Se a tela mostra um resultado e você clica em OPERADOR (+, -, *, /), ela mantém o valor para continuar a conta.
        if (limparNaProxima && !['+', '-', '*', '/', '.'].includes(valorDigitado)) {
            setContas(valorDigitado);
            setLimparNaProxima(false);
        } else {
            setContas(contas + valorDigitado);
            setLimparNaProxima(false); // Se começou a digitar, não é mais um "resultado pronto"
        }
    }

    function handleClear() {
        setContas('');
        setLimparNaProxima(false);
    }

    function handleDelete() {
        setContas(contas.slice(0, -1));
    }

    function handleEqual() {
        try {
            if (contas.includes('/0')) {
                setContas('Impossivel dividir por zero');
                setLimparNaProxima(true);
                return;
            }
            // O eval aceita a string digitada pelo usuario.
            const resultado = eval(contas).toString();
            setContas(resultado);
            setLimparNaProxima(true); // ATENÇÃO: Aqui dizemos para limpar no próximo número
        } catch (error) {
            setContas('Error');
            setLimparNaProxima(true);
        }

    }

    // Funções de um único clique (Raiz, Quadrado, etc)
    // Elas precisam setar o setLimparNaProxima(true) para que o próximo número apague o resultado
    function handleEnhanced() {
        try {
            setContas((parseFloat(contas) ** 2).toString());
            setLimparNaProxima(true);
        } catch (error) { setContas('Error'); }
    }

    function handleSquareRoot() {
        const num = parseFloat(contas);
        if (num < 0) {
            setContas('Impossivel calcular a raiz');
        } else {
            setContas(Math.sqrt(num).toString());
        }
        setLimparNaProxima(true);
    }

    function handlePercentage() {
        setContas((parseFloat(contas) / 100).toString());
        setLimparNaProxima(true);
    }

    function handleSignChange() {
        setContas((parseFloat(contas) * -1).toString());
        // Aqui não setamos limparNaProxima porque o usuário pode querer continuar operando o sinal
    }

    function handleReciprocal() {
        setContas((1 / parseFloat(contas)).toString());
        setLimparNaProxima(true);
    }

    return (
        <div className="Calculadora">
            
            <input className='contas' type='text' value={contas} onChange={handleChange} onKeyDown={handleKeyDown} />

            <div className="botoes">
                <button value='1' onClick={handleClick}>1</button>
                <button value='2' onClick={handleClick}>2</button>
                <button value='3' onClick={handleClick}>3</button>
                <button value='4' onClick={handleClick}>4</button>
                <button value='5' onClick={handleClick}>5</button>
                <button value='6' onClick={handleClick}>6</button>
                <button value='7' onClick={handleClick}>7</button>
                <button value='8' onClick={handleClick}>8</button>
                <button value='9' onClick={handleClick}>9</button>
                <button value='0' onClick={handleClick}>0</button>
                <button value='.' onClick={handleClick}>.</button>
                
                <button value='+' onClick={handleClick}>+</button>
                <button value='-' onClick={handleClick}>-</button>
                <button value='*' onClick={handleClick}>x</button>
                <button value='/' onClick={handleClick}>/</button>
                
                <button onClick={handleSignChange}>-/+</button>
                <button onClick={handlePercentage}>%</button>
                <button onClick={handleEnhanced}>x²</button>
                <button onClick={handleReciprocal}>1/x</button>
                <button onClick={handleSquareRoot}>√</button>
                <button onClick={handleClear}>C</button>
                <button onClick={handleDelete}>←</button>
                <button onClick={handleEqual}>=</button>
            </div>
        </div>
    );
}