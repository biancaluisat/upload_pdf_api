import AlunoModel from '../models/alunoModel.js';
import { gerarPdfTodos, gerarPdfAluno } from '../utils/pdfHelper.js';


export const buscarTodos = async (req, res) => {
    try {
        const registros = await AlunoModel.buscarTodos(req.query);

        if (!registros || registros.length === 0) {
            return res.status(200).json({ message: 'Nenhum relatório encontrado.' });
        }

        const pdf = await gerarPdfTodos(registros);
        return res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'inline; filename="alunos.pdf"'
        })

            .send(pdf);

    } catch (error) {
        console.error('Erro ao buscar pdf:', error);
        res.status(500).json({ error: 'Erro ao gerar pdf.' });
    }
};

export const buscarPorId = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const aluno = await AlunoModel.buscarPorId(parseInt(id));

        if (!aluno) {
            return res.status(404).json({ error: 'Aluno não encontrado.' });
        }

        const pdf = await gerarPdfAluno(aluno);
        return res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'inline; filename="alunos.pdf"'
        })

    } catch (error) {
        console.error('Erro ao gerar pdf por aluno:', error);
        res.status(500).json({ error: 'Erro ao buscar aluno.' });
    }
};
