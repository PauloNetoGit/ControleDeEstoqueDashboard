function TabelaProdutos({ produtos }) {
  return (
    <table border="1" width="100%">
      <thead>
        <tr>
          <th>Produto</th>
          <th>Tamanho</th>
          <th>Qtd</th>
          <th>Compra</th>
          <th>Venda</th>
          <th>Lucro Unit.</th>
          <th>Total Estoque</th>
        </tr>
      </thead>

      <tbody>
        {produtos.map((item) => (
          <tr key={item.id}>
            <td>{item.produto}</td>
            <td>{item.tamanho_idade}</td>
            <td>{item.quantidade}</td>
            <td>R$ {item.preco_compra}</td>
            <td>R$ {item.preco_venda}</td>
            <td>R$ {item.lucro_unitario}</td>
            <td>R$ {item.total_estimado}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default TabelaProdutos;