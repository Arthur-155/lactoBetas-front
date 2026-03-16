import './lactoBetas.css';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import Checkbox from '@mui/material/Checkbox';
import DeleteIcon from '@mui/icons-material/Delete';


function LactoBetas() {

    const URL = "localhost:8081/v1/betas";
    const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

    const [betas, setBetas] = useState([
        {selected: false, nome: "Arthur", data: "18/03/2026", posicao:1}
    ])

    function adicionarBeta(){
        const newBetinha = {
            selected: false,
            nome: "",
            data: "",
            posicao: betas.length+1
        }
        setBetas([...betas,newBetinha])
    }

    function updateField(index: number, field:string, value:string | boolean){
        const copia = [...betas]

        copia[index] = { 
            ...copia[index],
            [field]:value
        }
        setBetas(copia);
    }

    function removeSelected(){
        const filtered = betas.filter(beta => !beta.selected)
        .map((beta,index) => ({
            ...beta,
            posicao: index + 1
        }));
        setBetas(filtered);
    }

    const isSelected = betas.some(beta => beta.selected);

    return (
        <div className='container'>
            <input type="text" placeholder='Insira o Webhook Bratan.'/>
            <Stack spacing={2} direction="row" className='buttons'>
                <Button variant="contained" className={isSelected? 'showButton' : 'hiddenButton'} color='error' onClick={removeSelected}><DeleteIcon/></Button>
                <Button variant="contained" onClick={adicionarBeta}>Adicionar Beta</Button>
            </Stack>
            <table width={"60%"} border={1} className="tableBetas">
                <thead>

                    <tr>
                        <th></th>
                        <th>Nome</th>
                        <th>Próxima compra</th>
                        <th>Posição</th>
                    </tr>

                </thead>

                <tbody>
                   {betas.map((beta, index) => (
                    <tr key={index}>
                        <td><Checkbox {...label} onChange={(e) => updateField(index, "selected", e.target.checked)}/></td>
                        <td><input value={beta.nome} onChange={(e) =>updateField(index,"nome",e.target.value)}/></td>
                        <td><input value={beta.data} onChange={(e) => updateField(index, "data",e.target.value)} /></td>
                        <td>{beta.posicao}</td>
                    </tr>
                   ))}
                </tbody>

            </table>
        </div>
    )
}

export default LactoBetas;