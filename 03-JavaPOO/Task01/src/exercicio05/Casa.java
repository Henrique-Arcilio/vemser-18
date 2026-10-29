package exercicio05;

public class Casa extends Imovel{
    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa(String endereco, double areaTotal, double valorBase, double tamanhoQuintal, boolean possuiPiscina) {
        super(endereco, areaTotal, valorBase);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

}
