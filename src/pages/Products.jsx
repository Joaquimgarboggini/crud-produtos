import React, { useState, useEffect } from 'react';
import api from "../services/api";
import $ from 'jquery';
import 'datatables.net';
import { Button } from 'react-bootstrap';
import { FaEdit, FaTrash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function Products() {
    const [products, setProducts] = useState([]);
    const navigate = useNavigate();

    const loadProducts = async () => {
        const res = await api.get("/products");
        setProducts(res.data);
        $('#productsTable').DataTable();
    };

    useEffect(() => {
        loadProducts();
    }, []);

    const deleteProduct = async (id) => {
        if (window.confirm("Tem certeza que deseja excluir este produto?")) {
            await api.delete(`/products/${id}`);
            loadProducts();
        }
    };

    return(
        <div className='container mt-4'>
            <h2>Produtos</h2>
            <Button className='mb-3' onClick={() => navigate('/products/new')}>
                Novo Produto
            </Button>
            <table id="productsTable" className="table table-striped">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Preço</th>
                        <th>Ativo</th>
                        <th>Criado Em</th>
                        <th>Atualizado Em</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.nome}</td>
                            <td>R$ {p.preco.toFixed(2)}</td>
                            <td>{p.ativo ? "Sim" : "Nao"}</td>
                            <td>{p.data_criacao}</td>
                            <td>{p.data_atualizacao}</td>
                            <td>
                                <Button 
                                    variant="warning" 
                                    className="me-2" 
                                    onClick={() => navigate(`/products/edit/${p.id}`)}
                                >
                                    <FaEdit />
                                </Button>
                                <Button 
                                    variant="danger" 
                                    onClick={() => deleteProduct(p.id)}
                                >
                                    <FaTrash />
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}