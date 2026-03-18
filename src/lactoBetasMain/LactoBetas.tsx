import './lactoBetas.css';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import { useState } from 'react';
import Checkbox from '@mui/material/Checkbox';
import DeleteIcon from '@mui/icons-material/Delete';
import ThreeSixtyIcon from '@mui/icons-material/ThreeSixty';
import CloudSyncIcon from '@mui/icons-material/CloudSync';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';


function LactoBetas() {

    const URL = "http://localhost:8081/v1/betas";
    const label = { slotProps: { input: { 'aria-label': 'Checkbox demo' } } };

    type Beta = {
        id?: number,
        selected: boolean;
        name: string;
        description: string;
        data: string;
        position: number;
    };

    const [betas, setBetas] = useState<Beta[]>([]);

    function addBeta() {

        const newBetinha: Beta = {
            selected: false,
            name: "",
            description: "",
            data: "",
            position: betas.length + 1
        };

        setBetas([...betas, newBetinha]);
    }

    async function saveBeta() {
        try {
            const newBetas = betas.filter(beta => beta.id == null)
                .map((beta, index) => ({
                    ...beta,
                    position: index + 1
                }));

            for (let beta of newBetas) {
                await fetch(URL, {
                    method: 'POST',
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        name: beta.name,
                        description: beta.description,
                        data: beta.data,
                        position: beta.position
                    })
                })
            }

            await syncDataBase();
        } catch (e) {
            console.log(e);
        }
    }

    function updateField(index: number, field: string, value: string | boolean) {
        const copia = [...betas]

        copia[index] = {
            ...copia[index],
            [field]: value
        }
        setBetas(copia);
    }

    function removeSelected() {
        const filtered = betas.filter(beta => !beta.selected)
            .map((beta, index) => ({
                ...beta,
                posicao: index + 1
            }));
        setBetas(filtered);
    }

    async function rotateList() {
        try {
            await fetch(`${URL}/rotateQueue`, {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                }
            });
            const response = await fetch(`${URL}/ordered`);
            const data = await response.json();

            const formattedList = data.map((betas: any) => ({
                selected: false,
                nome: betas.name,
                description: betas.description,
                data: betas.data,
                posicao: betas.position
            }))
            setBetas(formattedList);
        } catch (e) {
            console.log("Deu erro dps do cara clicar pra rotacionar!");
        }
    }

    async function syncDataBase() {
        try {
            const response = await fetch(`${URL}/ordered`);
            const data = await response.json();

            const getList = data.map((betas: any) => ({
                selected: false,
                nome: betas.name,
                description: betas.description,
                data: betas.data,
                position: betas.position
            }))
            setBetas(getList);
        } catch (e) {
            console.log(e);
        }
    }

    const isSelected = betas.some(beta => beta.selected);

    return (
        <div className='container'>
            <input type="text" placeholder='Insira o Webhook Bratan.' className='webHook' />
            <Stack spacing={2} direction="row" className='buttons'>
                <Button variant="contained" className={isSelected ? 'showButton' : 'hiddenButton'} onClick={rotateList}><ThreeSixtyIcon /></Button>
                <Button variant="contained" className={isSelected ? 'showButton' : 'hiddenButton'} color='error' onClick={removeSelected}><DeleteIcon /></Button>
                <Button variant="contained" onClick={syncDataBase}><CloudSyncIcon /></Button>
                <Button variant="contained" onClick={saveBeta}><AddCircleOutlineIcon /> Salvar Beta Bratan</Button>
                <Button variant="contained" onClick={addBeta}>Adicionar Linha Bratan</Button>
            </Stack>
            <table width={"60%"} border={1} className="tableBetas">
                <thead>

                    <tr>
                        <th></th>
                        <th>Nome</th>
                        <th>Descrição</th>
                        <th>Próxima compra</th>
                        <th>Posição</th>
                    </tr>

                </thead>

                <tbody>
                    {betas.map((beta, index) => (
                        <tr key={index}>
                            <td><Checkbox {...label} onChange={(e) => updateField(index, "selected", e.target.checked)} /></td>
                            <td><input value={beta.name} onChange={(e) => updateField(index, "name", e.target.value)} /></td>
                            <td><input value={beta.description} onChange={(e) => updateField(index, "description", e.target.value)} /></td>
                            <td><input value={beta.data} onChange={(e) => updateField(index, "data", e.target.value)} /></td>
                            <td><input value={beta.position} /></td>
                        </tr>
                    ))}
                </tbody>

            </table>
        </div>
    )
}

export default LactoBetas;