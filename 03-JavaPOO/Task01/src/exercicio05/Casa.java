package exercicio05;

public class Casa extends Imovel{
    private double tamanhoQuintal;
    private boolean possuiPiscina;

    public Casa(String endereco, double areaTotal, double valorBase, double tamanhoQuintal, boolean possuiPiscina) {
        super(endereco, areaTotal, valorBase);
        this.tamanhoQuintal = tamanhoQuintal;
        this.possuiPiscina = possuiPiscina;
    }

    @Override
    public double calcularValorTotalLocacao() {
        if(possuiPiscina){
            return super.calcularValorTotalLocacao() + 300;
        }
        return super.calcularValorTotalLocacao();
    }

    @Override
    public String toString() {
        return super.toString() + "\n" +
                "Tamanho do quintal: " + tamanhoQuintal + " m²" + "\n" +
                "Piscina: " + possuiPiscina + "\n";
    }

    public double getTamanhoQuintal() {
        return tamanhoQuintal;
    }

}
