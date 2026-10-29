package exercicio01;

public class Main01 {
    public static void main(String[] args) {
        Produto produtoFisico = new ProdutoFisico("Betoneira", 2000.0, 80.0, 4);
        Produto produtoDigital = new ProdutoDigital("E-book Turma da Mônica", 25.99, 45);
        Produto produtoPromocional = new ProdutoPromocional("Feijão Carioca", 11.99, 0.5);

        System.out.println("================== Produtos ==================\n");

        System.out.println("****************** Físico ********************");
        System.out.println(produtoFisico);

        System.out.println("****************** Digital ********************");
        System.out.println(produtoDigital);


        System.out.println("****************** Promocional ********************");
        System.out.println(produtoPromocional);
    }
}
