/**
 * Aqui, é onde ficará os HTMLS dos PDFS. Cada função deve retornar uma string que é o html.
 */

import { ex } from "@fullcalendar/core/internal-common";

export function pdfTeste() {
  return `<div style="font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: auto; border: 1px solid #ddd;">
  <h1 style="text-align: center; color: #333;">Relatório de Vendas - Janeiro 2025</h1>
  <p style="text-align: center; color: #555;">Gerado em: 20/01/2025</p>

  <h2 style="color: #333; border-bottom: 2px solid #ddd; padding-bottom: 5px;">Resumo</h2>
  <p style="line-height: 1.6; color: #555;">
    Este relatório apresenta os dados consolidados das vendas realizadas no mês de janeiro de 2025.
    Ele inclui o total de vendas, produtos mais vendidos, e uma análise comparativa com meses anteriores.
  </p>

  <h2 style="color: #333; border-bottom: 2px solid #ddd; padding-bottom: 5px;">Detalhes</h2>
  <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
    <thead>
      <tr>
        <th style="border: 1px solid #ddd; padding: 8px; text-align: left; background-color: #f9f9f9;">Produto</th>
        <th style="border: 1px solid #ddd; padding: 8px; text-align: left; background-color: #f9f9f9;">Quantidade</th>
        <th style="border: 1px solid #ddd; padding: 8px; text-align: left; background-color: #f9f9f9;">Total (R$)</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td style="border: 1px solid #ddd; padding: 8px;">Produto A</td>
        <td style="border: 1px solid #ddd; padding: 8px;">120</td>
        <td style="border: 1px solid #ddd; padding: 8px;">12.000,00</td>
      </tr>
      <tr>
        <td style="border: 1px solid #ddd; padding: 8px;">Produto B</td>
        <td style="border: 1px solid #ddd; padding: 8px;">80</td>
        <td style="border: 1px solid #ddd; padding: 8px;">8.000,00</td>
      </tr>
      <tr>
        <td style="border: 1px solid #ddd; padding: 8px;">Produto C</td>
        <td style="border: 1px solid #ddd; padding: 8px;">50</td>
        <td style="border: 1px solid #ddd; padding: 8px;">5.000,00</td>
      </tr>
    </tbody>
  </table>

  <h2 style="color: #333; border-bottom: 2px solid #ddd; padding-bottom: 5px;">Análise</h2>
  <p style="line-height: 1.6; color: #555;">
    O total de vendas em janeiro foi de <strong>R$ 25.000,00</strong>, representando um aumento de 10% em relação a dezembro de 2024.
    O produto mais vendido foi o <strong>Produto A</strong>, seguido pelo <strong>Produto B</strong>.
  </p>

  <footer style="text-align: center; margin-top: 20px; color: #aaa;">
    <p>Relatório gerado automaticamente pelo sistema. &copy; 2025</p>
  </footer>
</div>
`;
}


export function templatePdfTermoDeAutorizacao() {
  return `<html lang="pt-br"></html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Cadastro do Aluno</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 0;
      padding: 0;
      background-color: #f9f9f9;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
    }

    .container {
      background: #fff;
      padding: 40px;
      max-width: 800px;
      width: 100%;
      border: 1px solid #ddd;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
    }

    p {
      margin-bottom: 15px;
      line-height: 1.6;
    }

    ol {
      margin: 0;
      padding: 0; /* Remove recuo padrão do ol */
    }

    ol li {
      margin-bottom: 10px;
      list-style-position: inside; /* Números alinhados com o texto */
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: 50px;
    }

    .box {
      width: 80px;
      height: 80px;
      background-color: #f0f0f0;
      margin-right: 20px;
      margin-left: 10px;
    }

    .header div {
      text-align: center;
    }

    .header h1, .header h2 {
      margin: 0;
      color: black;
    }

    .header h1 {
      font-size: 16px;
    }

    .header h2 {
      font-size: 14px;
      margin: 5px 0 0;
    }

    .timestamp {
      text-align: right;
      font-size: 12px;
      color: black;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
    }

    th, td {
      border: 1px solid #ddd;
      padding: 8px;
      text-align: left;
    }

    th {
      background-color: #f0f0f0;
      color: #333;
      text-align: center;
    }

    .signature {
      margin-top: 60px;
      display: flex;
      justify-content: space-between;
    }

    .signature-column {
      width: 48%;
      margin-right: 10px;
    }

    .signature-line {
      border-top: 1px solid #000;
      margin-top: 15px;
      width: 100%;
    }

    .sub-label {
      margin-top: 10px;
      font-size: 12px;
      color: black;
      display: inline-block;
    }

    footer {
      text-align: right;
      font-size: 10px;
      margin-top: 20px;
      color: #555;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="box"></div>
      <div>
        <h1>[Nome da Escola]</h1>
        <h2>Cadastro do Aluno</h2>
      </div>
      <div class="timestamp">
        00/00/00<br>00:00
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th colspan="2">Ficha Médica</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>O aluno faz algum tratamento médico?</td>
          <td>---</td>
        </tr>
        <tr>
          <td>O aluno está ingerindo medicação específica?</td>
          <td>---</td>
        </tr>
        <tr>
          <td>O aluno tem acompanhamento médico ou psicológico?</td>
          <td>---</td>
        </tr>
        <tr>
          <td>O aluno tem restrição a alguma atividade física?</td>
          <td>---</td>
        </tr>
        <tr>
          <td>O aluno sofreu alguma fratura ou trauma?</td>
          <td>---</td>
        </tr>
      </tbody>
    </table>

    <p style="font-weight: bold;">TERMO DE AUTORIZAÇÃO PARA USO DE IMAGEM E DADOS PESSOAIS</p>
    <p>Eu, [nome completo do responsável], portador do CPF nº [CPF do responsável], responsável legal pelo aluno [nome completo do aluno], inscrito no cadastro escolar sob o nº [número de matrícula], autorizo a [nome da instituição de ensino] a utilizar a imagem, voz, nome, dados pessoais e informações fornecidas para fins pedagógicos, administrativos e promocionais, conforme a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).</p>
    <p>Esta autorização abrange, mas não se limita a:</p>

      <p>1. Uso de imagens ou vídeos para divulgação em materiais institucionais.<p>
      <p>2. Uso de dados pessoais para cadastro e controle acadêmico.<p>
      <p>3. Finalidade exclusiva para fins educacionais e administrativos.<p>

    <p>O responsável está ciente de que pode revogar esta autorização a qualquer momento, respeitado o prazo necessário para a exclusão das informações já utilizadas.</p>
    <p>[Local], [Data]</p>

    <div class="signature">
      <div class="signature-column">
        <div class="signature-line"></div>
        <p class="sub-label">Local</p>
        <div class="signature-line"></div>
        <p class="sub-label">Nome do Responsável</p>
      </div>
      <div class="signature-column">
        <div class="signature-line"></div>
        <p class="sub-label">Data</p>
        <div class="signature-line"></div>
        <p class="sub-label">Assinatura do Responsável</p>
      </div>
    </div>

    <footer>
      <p>2/2</p>
    </footer>
  </div>
</body>
</html>`;
}

export function templatePdfBoletim (){
  return `<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Boletim Escolar</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 20px;
      line-height: 1.6;
    }

    .boletim {
      border: 1px solid black;
      padding: 10px;
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
    }

    .header {
      display: grid;
      grid-template-columns: 1fr 1fr 1fr;
      text-align: center;
    }

    .header p {
      margin: 5px 0;
    }

    .info {
      margin-top: 10px;
      display: grid;
      grid-template-columns: 1fr 1fr 1fr 1fr;
      gap: 10px;
      font-size: 14px;
    }

    .info span {
      display: block;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 20px;
    }

    table, th, td {
      border: 1px solid #000;
    }

    th, td {
      text-align: center;
      padding: 10px;
    }

    th {
      background-color: white;
    }

    .footer {
      margin-top: 20px;
      display: flex;
      justify-content: space-between;
    }
  </style>
</head>
<body>
  <div class="boletim">
    <div class="header">
      <p style="text-align: left;">Estado do [Nome do Estado]</p>
      <p style="text-align: center;">BOLETIM ESCOLAR</p>
      <p style="text-align: right;">Sistema Escolar</p>
      <p style="text-align: left;">Secretaria do Estado de Educação - SEED</p>
      <p style="text-align: center;">[NOME DA ESCOLA]</p>
      <p style="text-align: right;">[NOME DA CIDADE E ESTADO]</p>
    </div>

    <div class="info">
      <span>CGM: [Código Geral de Matrícula]</span>
      <span>Nome: [NOME DO ALUNO]</span>
      <span>RG: [RG DO ALUNO]</span>
      <span>N.º Chamada: [0]</span>
      <span>E-mail: [E-mail do Aluno]</span>
      <span>Ensino: Ensino Médio</span>
      <span>Ano Letivo: [0000]</span>
      <span>Data Início do Período: [00/00/00]</span>
      <span>Data Final do Período: [00/00/00]</span>
      <span>Curso: Ensino Médio por Blocos</span>
      <span>Período: [Manhã]</span>
      <span>Turma: [A]</span>
    </div>

    <table>
      <thead>
        <tr>
          <th colspan="1">Disciplina</th>
          <th colspan="2">1º Bimestre</th>
          <th colspan="2">2º Bimestre</th>
          <th colspan="2">3º Bimestre</th>
          <th colspan="2">4º Bimestre</th>
          <th>Total Faltas</th>
          <th>Média Final</th>
          <th>Resultado Final</th>
        </tr>
        <tr>
          <th></th>
          <th>Nota</th>
          <th>Faltas</th>
          <th>Nota</th>
          <th>Faltas</th>
          <th>Nota</th>
          <th>Faltas</th>
          <th>Nota</th>
          <th>Faltas</th>
          <th></th>
          <th></th>
          <th></th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>[Nome disciplina]</td>
          <td>0,0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0,0</td>
        </tr>
        <tr>
            <td>[Nome disciplina]</td>
            <td>0,0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0,0</td>
          </tr>
          <tr>
            <td>[Nome disciplina]</td>
            <td>0,0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0,0</td>
          </tr>
          <tr>
            <td>[Nome disciplina]</td>
            <td>0,0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0,0</td>
          </tr>
          <tr>
            <td>[Nome disciplina]</td>
            <td>0,0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0</td>
            <td>0</td>
            <td>0,0</td>
            <td>0,0</td>
          </tr>
          <td>[Nome disciplina]</td>
          <td>0,0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0,0</td>
        </tr>
        <td>[Nome disciplina]</td>
          <td>0,0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0,0</td>
        </tr>
        <td>[Nome disciplina]</td>
          <td>0,0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0</td>
          <td>0</td>
          <td>0,0</td>
          <td>0,0</td>
        </tr>

      </tbody>
    </table>

    <div class="footer">
      <p>Secretário(a): [Nome Secretário]</p>
      <p>Diretor: [Nome Diretor]</p>
      <p>Resultado Final: [Aprovado]</p>
    </div>
  </div>
</body>
</html>
`
}

export function templatePdfCadastroDoAluno (){
  return `<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Cadastro de Aluno</title>
    <style>

        @page {
            size: 170mm 210mm;
            margin: 10mm;
        }


        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f1f1f1;
            box-sizing: border-box;
        }


        .container {
          padding: 10mm;
            // width: 90%;
            // max-width: 350mm;
            // height: 100%;
            // background-color: #fff;
            // box-sizing: border-box;
            // border: 1px solid #ddd;
            // overflow: hidden;
            // margin: 0 auto;
        }


        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 5mm;
        }

        .timestamp {
            text-align: right;
            font-size: 12px;
            color: black;
        }

        .box {
            width: 60px;
            height: 60px;
            background-color: #f0f0f0;
            margin-right: 10px;
        }


        h1, h2 {
            margin: 0;
        }

        h1 {
            font-size: 16px;
            margin-bottom: 4px;
        }

        h2 {
            font-size: 14px;
            padding: 6px;
            border: 1px solid #ddd;
            margin-bottom: 8px;
            text-align: center;
        }


        h2:nth-of-type(1) {
            background-color: transparent;
        }


        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 5mm;
        }

        th, td {
            border: 1px solid #ddd;
            padding: 5px;
            text-align: left;
            font-size: 0.9em;
        }

        th {
            background-color: #f4f4f4;
        }


        @media print {
            body {
                margin: 0;
                padding: 0;
            }

            .container {
                width: 90%;
                max-width: 210mm;
                margin: 0 auto;
                padding: 10mm;
            }

            .page {
                box-shadow: none;
                border: none;
                margin: 0;
                page-break-before: always;
            }


            .page {
                page-break-inside: avoid;
                page-break-before: always;
                min-height: 280mm;
                max-height: 280mm;
            }
        }

    </style>
</head>
<body>

    <div class="container">
        <div class="header">
            <div class="box"></div>
            <div>
                <h1>[Nome da Escola]</h1>
                <h1>Cadastro do Aluno</h1>
            </div>
            <div class="timestamp">
                00/00/00<br>00:00
            </div>
        </div>

        <div class="page">
            <h2>Dados do Aluno</h2>
            <table>
                <tr>
                    <th>CPF</th>
                    <th>Nome completo aluno</th>
                    <th>Matrícula</th>
                    <th>Data de nascimento</th>
                    <th>Gênero</th>
                </tr>
                <tr>
                    <td>123.456.789-89</td>
                    <td>Lucas Costa</td>
                    <td>123456</td>
                    <td>23/10/2024</td>
                    <td>Masculino</td>
                </tr>
            </table>

            <h2>Responsáveis</h2>
            <table>
                <tr>
                    <th>Nome completo responsável</th>
                    <th>E-mail responsável</th>
                </tr>
                <tr>
                    <td>Sergio Costa</td>
                    <td>sergiocosta@gmail.com</td>
                </tr>
                <tr>
                    <td>Maria Costa</td>
                    <td>mariacosta@gmail.com</td>
                </tr>
            </table>

            <h2>Endereço</h2>
            <table>
                <tr>
                    <th>CEP</th>
                    <th>Endereço</th>
                    <th>Número</th>
                    <th>Complemento</th>
                    <th>Bairro</th>
                    <th>Cidade</th>
                    <th>Estado</th>
                </tr>
                <tr>
                    <td>84032-350</td>
                    <td>Av. Vicente Machado</td>
                    <td>55</td>
                    <td>Casa</td>
                    <td>Boa Vista</td>
                    <td>São Paulo</td>
                    <td>São Paulo</td>
                </tr>
            </table>

            <h2>Ficha Médica</h2>
            <table>
                <tr>
                    <th>Campo</th>
                    <th>---</th>
                </tr>
                <tr>
                    <td>Altura (m):</td>
                    <td>1,75</td>
                </tr>
                <tr>
                    <td>Peso (kg):</td>
                    <td>80</td>
                </tr>
                <tr>
                    <td>Tipo Sanguíneo:</td>
                    <td>A</td>
                </tr>
                <tr>
                    <td>Número da Carteira do SUS:</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>Fator RH:</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>Em caso de emergência, autorizo levar meu(minha) filho(a) para o Hospital ou Clínica mais próximos:</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>Em caso de emergência, caso não seja encontrado pais ou responsáveis, avisar:</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno possui plano de saúde?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno é alérgico a algum medicamento?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno é alérgico a algum alimento?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno possui doença congênita?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno é fumante?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno já contraiu caxumba?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno já contraiu sarampo?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno já contraiu rubéola?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno já contraiu catapora?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno já contraiu escarlatina?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno já contraiu coqueluche?</td>
                    <td>---</td>
                </tr>
                <br>
                <br>
                <tr>
                    <td>O aluno é epiléptico?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>Está em tratamento?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno é hemofílico?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno tem hipertensão?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno é asmático?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>O aluno é diabético?</td>
                    <td>---</td>
                </tr>
                <tr>
                    <td>Depende de insulina?</td>
                    <td>---</td>
                </tr>
            </table>
        </div>
    </div>

</body>
</html>
`
}

export function templatePdfFicha (){
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tabela</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f9f9f9;
            margin: 20px;
            display: flex;
            justify-content: center;
        }

        .table-wrapper {
            width: 2300px;
            border: 1px solid #000;
            background-color: #fff;
        }

        .header {
            border-bottom: 1px solid #000;
            padding: 20px;
        }

        .header-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .logo {
            width: 160px;
            height: 160px;
            background-color: #ccc;
        }

        .header-container {
            text-align: left;
            width: 500px;
            margin: 0 auto;
        }

        .header-label {
            font-size: 16px;
            margin-bottom: 4px;
        }

        .header-box {
            border: 2px solid black;
            border-radius: 8px;
            padding: 16px;
            font-size: 20px;
            text-align: center;
            font-weight: bold;
        }

        .header-title {
            flex-grow: 1;
            margin-left: 20px;
        }

        .header-title h1, .header-title h2 {
            margin: 0;
        }

        .header-title h1 {
            font-size: 20px;
        }

        .header-title h2 {
            font-size: 16px;
        }

        .info {
            margin-top: 10px;
            font-size: 14px;
        }

        .horizontal-info {
            display: flex;
            gap: 10px;
            justify-content: space-between;
            margin: 20px 0;
        }

        .info-box-container {
            flex: 1;
            text-align: center;
        }

        .info-box {
            border: 2px solid ;
            border-radius: 7px;
            padding: 10px;
            font-size: 14px;
            font-weight: bold;
        }

        table {
            width: 100%;
            border-collapse: collapse;
        }

        th, td {
            border: 1px solid #000;
            padding: 8px;
            text-align: left;
            word-wrap: break-word;
        }

        th {
            background-color: #f2f2f2;
            font-weight: bold;
        }
        th.number, td.number {
            width: 40px;
            text-align: center;
        }

        th.status, td.status {
            width: 60px;
            text-align: center;
        }

        th.data, td.data {
            width: 100px;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="table-wrapper">
        <div class="header">
            <div class="header-content">
                <div class="logo"></div>
                <div class="header-title">
                    <p style="text-align: right; padding-top: 20px;">Página(s): <strong>1/1</strong></p>
                    <h1 style="font-size: 30px;">NOME DO COLÉGIO</h1>
                    <h2 style="font-size: 30px; padding-top: 12px;">LISTAGEM DE ALUNOS - CONTATO</h2>
                    <p class="info" style="font-size: 12px;">QNQ Conjunto 1, Lotes 19/20, Ceilândia Norte - Ceilândia / DF - CEP: 00000000 - Tel: (00) 0000-0000</p>
                    <p class="info" style="font-size: 12px; margin-top: 0px;">Ato Legal:</p>
                    <p style="text-align: right; margin-top: -15px;">Data: <strong>00/00/0000</strong></p>

                </div>
            </div>


            <div class="horizontal-info">
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Período Letivo</div>
                    <div class="info-box">0000</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Disciplina</div>
                    <div class="info-box">[Nome da Disciplina]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Etapa</div>
                    <div class="info-box">[1º Série]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Turno</div>
                    <div class="info-box">[Matutino]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Turma</div>
                    <div class="info-box">[Série A - Matutino]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Curso</div>
                    <div class="info-box">[Ensino Médio]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Professor(a)</div>
                    <div class="info-box">[Nome do Professor]</div>
                </div>
            </div>
        </div>

        <table>
            <thead>
                <tr>
                    <th class="number">N°</th>
                    <th class="matricula">Matrícula</th>
                    <th class="aluno">Aluno</th>
                    <th class="status">Status</th>
                    <th class="data">Data Matrícula</th>
                    <th class="responsavel" style="text-align: center;">Responsável</th>
                    <th class="telefone" style="text-align: center;">Telefone</th>
                    <th class="email" style="text-align: center;">Email</th>
                </tr>
            </thead>
            <tbody>

                <tr>
                    <td class="number">1</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">2</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">3</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">4</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">5</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">6</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">7</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">8</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">9</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">10</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">11</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">12</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">13</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">14</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">15</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">16</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">17</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">18</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">19</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">20</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">21</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">22</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">23</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">24</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">25</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">26</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">27</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">28</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">29</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
                <tr>
                    <td class="number">30</td>
                    <td class="matricula">00000000</td>
                    <td class="aluno">[Nome do aluno]</td>
                    <td class="status">CS</td>
                    <td class="data">00/00/0000</td>
                    <td class="responsavel" style="text-align: center;">00 00000 0000</td>
                    <td class="telefone" style="text-align: center;">00 00000 0000</td>
                    <td class="email" style="text-align: center;">nome@email.com</td>
                </tr>
            </tbody>
        </table>
    </div>
</body>
</html>
`
}

export function templatePdfDiarioDeFrequenciaPequeno (){
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Diario de Frequencia</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f9f9f9;
            display: flex;
            justify-content: center;
            align-items: flex-start;
            height: 100vh;
        }
        .table-wrapper {
            width: 620mm;
            border: 1px solid #000;
            background-color: #fff;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            padding: 20px;
            margin-top: 20px;
        }

        .header {
            border-bottom: 1px solid #000;
            padding: 20px;
        }

        .header-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .logo {
            width: 160px;
            height: 160px;
            background-color: #ccc;
        }

        .header-container {
            text-align: left;
            width: 500px;
            margin: 0 auto;
        }

        .header-label {
            font-size: 16px;
            margin-bottom: 4px;
        }

        .header-box {
            border: 2px solid black;
            border-radius: 8px;
            padding: 16px;
            font-size: 20px;
            text-align: center;
            font-weight: bold;
        }

        .header-title {
            flex-grow: 1;
            margin-left: 20px;
        }

        .header-title h1, .header-title h2 {
            margin: 0;
        }

        .header-title h1 {
            font-size: 20px;
        }

        .header-title h2 {
            font-size: 16px;
        }

        .info {
            margin-top: 10px;
            font-size: 14px;
        }

        .horizontal-info {
            display: flex;
            gap: 10px;
            justify-content: space-between;
            margin: 20px 0;
        }

        .info-box-container {
            flex: 1;
            text-align: center;
        }

        .info-box {
            border: 2px solid ;
            border-radius: 7px;
            padding: 10px;
            font-size: 14px;
            font-weight: bold;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 20px;
        }
        table, th, td {
            border: 1px solid #000;
        }
        th, td {
            padding: 8px;
            text-align: left;
            font-size: 14px;
        }
        th:nth-child(1) {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            height: 40px;
        }
        th:nth-child(1) span {
            display: block;
            text-align: center;
        }
        td:nth-child(1) {
            width: 110px;
            text-align: center;
        }
        th:nth-child(2), td:nth-child(2) {
            width: 30px;
            text-align: center;
        }

        .footer {
            display: flex;
            justify-content: space-between;
            margin-top: 700px;
        }
        .footer div {
            text-align: center;
        }
        .footer div p {
            margin: 5px 0;
            font-size: 14px;
        }

        .other-records {
            width: 100%;
            border: 1px solid #000;
            margin-top: 20px;
            padding: 10px;
            box-sizing: border-box;
        }
        .other-records h3 {
            margin: 0 0 10px 0;
            font-size: 16px;
            text-align: center;
            font-weight: bold;
        }
        .other-records-empty {
            height: 100px;
            background-color: #fff;
            border-top: 1px solid #000;
        }
    </style>
</head>
<body>
    <div class="table-wrapper">
        <div class="header">
            <div class="header-content">
                <div class="logo"></div>
                <div class="header-title">
                    <p style="text-align: right; padding-top: 20px;">Página(s): <strong>1/1</strong></p>
                    <h1 style="font-size: 30px;">NOME DO COLÉGIO</h1>
                    <h2 style="font-size: 30px; padding-top: 12px;">DIÁRIO DE FREQUÊNCIA - 1º BIMESTRE</h2>
                    <p class="info" style="font-size: 12px;">QNQ Conjunto 1, Lotes 19/20, Ceilândia Norte - Ceilândia / DF - CEP: 00000000 - Tel: (00) 0000-0000</p>
                    <p class="info" style="font-size: 12px; margin-top: 0px;">Ato Legal:</p>
                    <p style="text-align: right; margin-top: -15px;">Aulas Ministradas: <strong>12</strong></p>

                </div>
            </div>


            <div class="horizontal-info">
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Período Letivo</div>
                    <div class="info-box">0000</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Disciplina</div>
                    <div class="info-box">[Nome da Disciplina]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Etapa</div>
                    <div class="info-box">[1º Série]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Turno</div>
                    <div class="info-box">[Matutino]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Turma</div>
                    <div class="info-box">[Série A - Matutino]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Curso</div>
                    <div class="info-box">[Ensino Médio]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Professor(a)</div>
                    <div class="info-box">[Nome do Professor]</div>
                </div>
            </div>
        </div>



        <div class="table-container">
            <table>
                <thead>
                    <tr>
                        <th><span>Dt.</span><span>Matrícula</span></th>
                        <th>H/A</th>
                        <th>Conteúdo Ministrado</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>00/00/0000</td>
                        <td>1</td>
                        <td>[Descrição do conteúdo]</td>
                    </tr>
                    <tr>
                        <td>00/00/0000</td>
                        <td>1</td>
                        <td>[Descrição do conteúdo]</td>
                    </tr>
                    <tr>
                        <td>00/00/0000</td>
                        <td>1</td>
                        <td>[Descrição do conteúdo]</td>
                    </tr>
                    <tr>
                        <td>00/00/0000</td>
                        <td>1</td>
                        <td>[Descrição do conteúdo]</td>
                    </tr>
                    <tr>
                        <td>00/00/0000</td>
                        <td>1</td>
                        <td>[Descrição do conteúdo]</td>
                    </tr>
                    <tr>
                        <td>00/00/0000</td>
                        <td>1</td>
                        <td>[Descrição do conteúdo]</td>
                    </tr>
                    <tr>
                        <td>00/00/0000</td>
                        <td>1</td>
                        <td>[Descrição do conteúdo]</td>
                    </tr>
                    <tr>
                        <td>00/00/0000</td>
                        <td>1</td>
                        <td>[Descrição do conteúdo]</td>
                    </tr>
                    <tr>
                        <td>00/00/0000</td>
                        <td>1</td>
                        <td>[Descrição do conteúdo]</td>
                    </tr>
                    <tr>
                        <td>00/00/0000</td>
                        <td>1</td>
                        <td>[Descrição do conteúdo]</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="other-records">
            <h3 style="text-align: left;">Outros Registros</h3>
            <div class="other-records-empty"></div>
        </div>

        <div class="footer">
            <div>
                <p>_______/________/________</p>
                <p>Data</p>
            </div>
            <div>
                <p>___________________________________________________________</p>
                <p>Ass. Professor(a)</p>
            </div>
            <div>
                <p>___________________________________________________________</p>
                <p>Ass. Coordenador(a)</p>
            </div>
            <div>
                <p>___________________________________________________________</p>
                <p>Ass. Secretário(a)</p>
            </div>
        </div>
        </div>
    </div>
</body>
</html>
`
}

export function templatePdfFotosDosAlunos (){
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Listagem de Alunos Fotos</title>
    <style>
              body {
            font-family: Arial, sans-serif;
            margin: 20px;
            padding: 20px;
        }

        .table-wrapper {
            width: 620mm;
            border: 1px solid #000;
            background-color: #fff;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            padding: 40px;
            margin-top: 20px;
        }

        .header {
            border-bottom: 1px solid #000;
            padding: 20px;
        }

        .header-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .logo {
            width: 160px;
            height: 160px;
            background-color: #ccc;
        }

        .header-container {
            text-align: left;
            width: 500px;
            margin: 0 auto;
        }

        .header-label {
            font-size: 16px;
            margin-bottom: 4px;
        }

        .header-box {
            border: 2px solid black;
            border-radius: 8px;
            padding: 16px;
            font-size: 20px;
            text-align: center;
            font-weight: bold;
        }

        .header-title {
            flex-grow: 1;
            margin-left: 20px;
        }

        .header-title h1, .header-title h2 {
            margin: 0;
        }

        .header-title h1 {
            font-size: 20px;
        }

        .header-title h2 {
            font-size: 16px;
        }

        .info {
            margin-top: 10px;
            font-size: 14px;
        }

        .horizontal-info {
            display: flex;
            gap: 10px;
            justify-content: space-between;
            margin: 20px 0;
        }

        .info-box-container {
            flex: 1;
            text-align: center;
        }

        .info-box {
            border: 2px solid ;
            border-radius: 7px;
            padding: 10px;
            font-size: 14px;
            font-weight: bold;
        }

        .table {
            width: 100%;
            border-collapse: collapse;
        }

        .table th, .table td {
            border: 1px solid #000;
            padding: 10px;
            text-align: left;
            vertical-align: top;
        }

        .table th {
            background-color: #f0f0f0;
            font-weight: bold;
        }

        .students-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 40px;
            margin-top: 20px;
        }

        .student {
            display: flex;
            align-items: flex-start;
            gap: 10px;
        }

        .student:nth-child(3n+1) {
            grid-column: 1;
        }

        .student:nth-child(3n+2) {
            grid-column: 2;
        }

        .student:nth-child(3n) {
            grid-column: 3;
        }

        .logo {
            width: 160px;
            height: 160px;
            background-color: #ccc;
        }

        .student-info {
            font-size: 14px;
            line-height: 1.6;
        }
    </style>
</head>
<body>
    <div class="table-wrapper">
        <div class="header">
            <div class="header-content">
                <div class="logo"></div>
                <div class="header-title">
                    <p style="text-align: right; padding-top: 20px;">Página(s): <strong>1/2</strong></p>
                    <h1 style="font-size: 30px;">NOME DO COLÉGIO</h1>
                    <h2 style="font-size: 30px; padding-top: 12px;">LISTAGEM DE ALUNOS - FOTOS</h2>
                    <p class="info" style="font-size: 12px;">QNQ Conjunto 1, Lotes 19/20, Ceilândia Norte - Ceilândia / DF - CEP: 00000000 - Tel: (00) 0000-0000</p>
                    <p class="info" style="font-size: 12px; margin-top: 0px;">Ato Legal:</p>
                    <p style="text-align: right; margin-top: -15px;">Data: <strong>00/00/0000</strong></p>

                </div>
            </div>


            <div class="horizontal-info">
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Período Letivo</div>
                    <div class="info-box">0000</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Disciplina</div>
                    <div class="info-box">[Nome da Disciplina]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Etapa</div>
                    <div class="info-box">[1º Série]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Turno</div>
                    <div class="info-box">[Matutino]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Turma</div>
                    <div class="info-box">[Série A - Matutino]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Curso</div>
                    <div class="info-box">[Ensino Médio]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Professor(a)</div>
                    <div class="info-box">[Nome do Professor]</div>
                </div>
            </div>
        </div>

    <div class="students-grid">
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> nome@gmail.com</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong>[nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong>[nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong>[nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]</p>
            </div>
        </div>
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong>[nome@gmail.com]</p>
            </div>
        </div>
            <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Nome do aluno]</p>
                <p><strong>Matrícula:</strong> 0000000</p>
                <p><strong>E-mail:</strong> [nome@gmail.com]]</p>
            </div>
        </div>
        <!-- Additional rows for columns 2 and 3 -->
        <div class="student">
            <div class="logo"></div>
            <div class="student-info">
                <p><strong>Nome:</strong> [Novo Aluno]</p>
                <p><strong>Matrícula:</strong> 1111111</p>
                <p><strong>E-mail:</strong>[nome@gmail.com]</p>
            </div
`
}

export function templatePdfDiarioDeNotas (){
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Diário de Notas</title>
    <style>
            body {
            font-family: Arial, sans-serif;
            /* margin: 10;
            padding: 1;
            background-color: #ffffff;
            padding-left: 50px; */
        }

        .table-wrapper {
            border: 1px solid #000;
            /* width: 620mm;
            background-color: #fff;
            box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
            padding: 20px;
            margin-top: 20px; */
        }

        .header {
            border-bottom: 1px solid #000;
            padding: 20px;
        }

        .header-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .logo {
            width: 160px;
            height: 160px;
            background-color: #ccc;
        }

        .header-container {
            text-align: left;
            width: 500px;
            margin: 0 auto;
        }

        .header-label {
            font-size: 10px;
            margin-bottom: 4px;
        }

        .header-box {
            border: 2px solid black;
            border-radius: 8px;
            padding: 16px;
            font-size: 20px;
            text-align: center;
            font-weight: bold;
        }

        .header-title {
            flex-grow: 1;
            margin-left: 20px;
        }

        .header-title h1, .header-title h2 {
            margin: 0;
        }

        .header-title h1 {
            font-size: 20px;
        }

        .header-title h2 {
            font-size: 16px;
        }

        .info {
            margin-top: 10px;
            font-size: 14px;
        }

        .horizontal-info {
            display: flex;
            gap: 10px;
            justify-content: space-between;
            /* margin: 20px 0; */
        }

        .info-box-container {
            flex: 1;
            text-align: center;
        }

        .info-box {
            border: 2px solid ;
            border-radius: 7px;
            padding: 8px;
            font-size: 8px;
            font-weight: bold;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 30px;
        }

        table, th, td {
            border: 1px solid black;
        }

        th, td {
            text-align: center;
            padding: 10px;
            font-size: 12px;
        }

        .legend {
            margin-top: 20px;
            font-size: 12px;
        }

        .signatures {
            display: flex;
            justify-content: space-between;
            margin-top: 30px;
            font-size: 14px;
        }

        .signature {
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="table-wrapper">
        <div class="header">
            <div class="header-content">
                <div class="header-title">
                    <h1 style="font-size: 10px;">NOME DO COLÉGIO</h1>
                    <h2 style="font-size: 10px;">DIÁRIO NOTAS - 1º BIMESTRE</h2>
                    <p class="info" style="font-size: 12px;">QNQ Conjunto 1, Lotes 19/20, Ceilândia Norte - Ceilândia / DF - CEP: 00000000 - Tel: (00) 0000-0000</p>
                    <p class="info" style="font-size: 12px; margin-top: 0px;">Ato Legal:</p>
                    <p style="text-align: right; margin-top: -15px;">Aulas Ministradas: <strong>12</strong></p>

                </div>
            </div>


            <div class="horizontal-info">
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Período Letivo</div>
                    <div class="info-box">0000</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Disciplina</div>
                    <div class="info-box">[Nome da Disciplina]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Etapa</div>
                    <div class="info-box">[1º Série]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Turno</div>
                    <div class="info-box">[Matutino]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Turma</div>
                    <div class="info-box">[Série A - Matutino]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Curso</div>
                    <div class="info-box">[Ensino Médio]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Professor(a)</div>
                    <div class="info-box">[Nome do Professor]</div>
                </div>
            </div>
        </div>

        <table>
            <thead>
                <tr>
                    <th>Nº</th>
                    <th>Matrícula</th>
                    <th style="text-align: left;">Aluno</th>
                    <th>Status</th>
                    <th>Dt. Matrí.</th>
                    <th>FT</th>
                    <th>AV1</th>
                    <th>AV2</th>
                    <th>TR1</th>
                    <th>R1</th>
                    <th>AD1</th>
                    <th>TF1</th>
                </tr>
            </thead>
            <tbody>

                <tr>
                    <td>1</td>
                    <td>000000</td>
                    <td style="text-align: left;" >[Nome de Aluno]</td>
                    <td>CS</td>
                    <td>00/00/0000</td>
                    <td>00</td>
                    <td>6.50</td>
                    <td>5.40</td>
                    <td>4.00</td>
                    <td>12</td>
                    <td>0</td>
                </tr>


            </tbody>
        </table>

        <div class="legend">
            <p style="font-size: 10px; padding-left: 5px;">Legenda: CS=Cursando, CN=Cancelado, TE=Transferido, TR=Trancado, TI=Transferência Interna, DS=Desistente, TA=Transferido, RM=Remanejado, TF=Total Faltas, A=Avaliação MP=Média Parcial, RF=Recuperação Final, MF=Média Final, SF=Situação Final (AP=Aprovado, RP=Reprovado Nota, RF=Reprovado Falta)</p>
        </div>

         <div class="signatures">
            <div class="date">
                <p>_______/____/________</p>
                <p style="text-align: center;">Data</p>
            </div>
            <div class="signature">
                <p>_____________________________________</p>
                <p>Ass. Professor(a)</p>
            </div>
            <div class="signature">
                <p>_____________________________________</p>
                <p>Ass. Secretário(a)</p>
            </div>
        </div>
    </div>
</body>
</html>
`}

export function templatePdfDiarioDeFrequenciaGrande(){
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Diário de Frequência</title>
    <style>
           body {
            font-family: Arial, sans-serif;
            margin: 2;
            padding: 40px;
        }
        .table-wrapper {
            width: 3000px;
            border: 1px solid #000;
            background-color: #fff;
            padding: 50px;
        }

        .header {
            border-bottom: 1px solid #000;
            padding: 20px;
        }

        .header-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .logo {
            width: 160px;
            height: 160px;
            background-color: #ccc;
        }

        .header-container {
            text-align: left;
            width: 500px;
            margin: 0 auto;
        }

        .header-label {
            font-size: 16px;
            margin-bottom: 4px;
        }

        .header-box {
            border: 2px solid black;
            border-radius: 8px;
            padding: 16px;
            font-size: 20px;
            text-align: center;
            font-weight: bold;
        }

        .header-title {
            flex-grow: 1;
            margin-left: 20px;
        }

        .header-title h1, .header-title h2 {
            margin: 0;
        }

        .header-title h1 {
            font-size: 20px;
        }

        .header-title h2 {
            font-size: 16px;
        }

        .info {
            margin-top: 10px;
            font-size: 14px;
        }

        .horizontal-info {
            display: flex;
            gap: 10px;
            justify-content: space-between;
            margin: 20px 0;
        }

        .info-box-container {
            flex: 1;
            text-align: center;
        }

        .info-box {
            border: 2px solid ;
            border-radius: 7px;
            padding: 10px;
            font-size: 14px;
            font-weight: bold;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed; /* Força largura fixa nas células */
        }
        th, td {
            border: 1px solid black;
            text-align: center;
            padding: 5px;
            font-size: 12px;
            box-sizing: border-box; /* Garante que largura inclua borda e padding */
            overflow: hidden; /* Garante que o conteúdo fique dentro da célula */
        }
        .small-cell {
          width: 30px; /* Largura da célula */
          height: 50px; /* Altura suficiente para o texto rotacionado */
          transform: rotate(90deg); /* Mantém a rotação */
          transform-origin: center center; /* Pivô no centro */
          white-space: nowrap; /* Evita quebra de linha */
          overflow: visible; /* Permite que o texto rotacionado seja exibido corretamente */
          text-align: center; /* Centraliza o texto */
          padding: 0px; /* Espaçamento interno */
          box-sizing: border-box; /* Inclui padding e borda no tamanho */
           font-size: 12px; /* Ajusta o tamanho da fonte */
        }
        .wide-cell {
            width: 900px; /* Largura ajustada para "Aluno" */
            height: 50px;
            text-align: left;
        }
        .narrow-cell {
            width: 100px; /* Ajustando largura para "Matrícula" */
        }
        .extra-narrow-cell {
            width: 50px; /* Ajustando largura para "Nº" */
        }
        .status-cell {
            width: 50px; /* Largura da célula */
          height: 75px; /* Altura suficiente para o texto rotacionado */
          transform: rotate(90deg); /* Mantém a rotação */
          transform-origin: center center; /* Pivô no centro */
          white-space: nowrap; /* Evita quebra de linha */
          overflow: visible; /* Permite que o texto rotacionado seja exibido corretamente */
          text-align: center; /* Centraliza o texto */
          padding: 0px; /* Espaçamento interno */
          box-sizing: border-box; /* Inclui padding e borda no tamanho */
           font-size: 12px; /* Ajusta o tamanho da fonte */
        }
        .date-cell {
            width: 105px; /* Largura ajustada para "Dt. Matrícula" */
        }
        .tf-cell {
            width: 30px; /* Ajustando largura para "TF" */
        }
        .legend {
            margin-top: 10px;
            font-size: 12px;
        }
        .footer {
            margin-top: 20px;
            display: flex;
            justify-content: space-between;
            font-size: 12px;
        }
        .signature {
            width: 15%;
            text-align: center;
            border-top: 1px solid black;
            padding-top: 10px;
            margin-top: 40px;
            padding-bottom: 20px;
        }
    </style>
</head>
<body>
    <div class="table-wrapper">
        <div class="header">
            <div class="header-content">
                <div class="logo"></div>
                <div class="header-title">
                    <p style="text-align: right; padding-top: 20px;">Página(s): <strong>1/1</strong></p>
                    <h1 style="font-size: 30px;">NOME DO COLÉGIO</h1>
                    <h2 style="font-size: 30px; padding-top: 12px;">DIÁRIO DE FREQUÊNCIA - 1º BIMESTRE</h2>
                    <p class="info" style="font-size: 12px;">QNQ Conjunto 1, Lotes 19/20, Ceilândia Norte - Ceilândia / DF - CEP: 00000000 - Tel: (00) 0000-0000</p>
                    <p class="info" style="font-size: 12px; margin-top: 0px;">Ato Legal:</p>
                    <p style="text-align: right; margin-top: -15px;">Aulas Ministradas: <strong>12</strong></p>

                </div>
            </div>


            <div class="horizontal-info">
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Período Letivo</div>
                    <div class="info-box">0000</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Disciplina</div>
                    <div class="info-box">[Nome da Disciplina]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Etapa</div>
                    <div class="info-box">[1º Série]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Turno</div>
                    <div class="info-box">[Matutino]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Turma</div>
                    <div class="info-box">[Série A - Matutino]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Curso</div>
                    <div class="info-box">[Ensino Médio]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Professor(a)</div>
                    <div class="info-box">[Nome do Professor]</div>
                </div>
            </div>
        </div>
    <table>
        <thead>
            <tr>
                <th class="extra-narrow-cell">Nº</th>
                <th class="narrow-cell">Matrícula</th>
                <th class="wide-cell">Aluno</th>
                <th class="status-cell">Status</th>
                <th class="date-cell">Dt. Matrícula</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="tf-cell">TF</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>1</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>

            </tr>
            <tr>
                <td>2</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td style="width: 50px;">CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr>
                <td>3</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr>
                <td>4</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr>
                <td>5</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>6</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>7</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>8</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>9</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>10</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>11</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>12</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>13</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>14</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
            </tr>
            <tr></tr>
                <td>15</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
            </tr>
            <tr>
                <td>16</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
            </tr>

            </tr>
                <td>17</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
            </tr>
            <tr></tr>
                <td>18</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>19</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>20</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>21</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>22</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>23</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>24</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>25</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>26</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <tr></tr>
                <td>27</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <td>28</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>

            <td>29</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>
            <td>30</td>
                <td>000000</td>
                <td style="text-align: left;">Nome do Aluno</td>
                <td>CS</td>
                <td>00/00/0000</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">*</td>
            </tr>

        </tbody>
    </table>

    <div class="legend">
        <p style="font-size: 20px;"><strong>Legenda:</strong> CS=Cursando, CN=Cancelado, TE=Transferido, TR=Trancado, TI=Transferência Interna, DS=Desistente, TA=Transferido, RM=Remanejado, *=Presença, F=Falta, J=Falta Justificada, RE=Regime Especial, TF=Total Faltas</p>
    </div>

    <div class="footer" style="margin-top: 40px;">
        <div class="signature">
            Data
        </div>
        <div class="signature">
            Assinatura do Professor
        </div>
        <div class="signature">
            Assinatura do Secretário
        </div>
    </div>
</body>
</html>
`
}

export function templatePffDiarioDeFrequenciaEnorme() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Diário de Frequência</title>
    <style>
           body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 20px;
        }
        .table-wrapper {
            width: 3000px;
            border: 1px solid #000;
            background-color: #fff;
            padding: 20px;
        }

        .header {
            border-bottom: 1px solid #000;
            padding: 20px;
        }

        .header-content {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }

        .logo {
            width: 160px;
            height: 160px;
            background-color: #ccc;
        }

        .header-container {
            text-align: left;
            width: 500px;
            margin: 0 auto;
        }

        .header-label {
            font-size: 16px;
            margin-bottom: 4px;
        }

        .header-box {
            border: 2px solid black;
            border-radius: 8px;
            padding: 16px;
            font-size: 20px;
            text-align: center;
            font-weight: bold;
        }

        .header-title {
            flex-grow: 1;
            margin-left: 20px;
        }

        .header-title h1, .header-title h2 {
            margin: 0;
        }

        .header-title h1 {
            font-size: 20px;
        }

        .header-title h2 {
            font-size: 16px;
        }

        .info {
            margin-top: 10px;
            font-size: 14px;
        }

        .horizontal-info {
            display: flex;
            gap: 10px;
            justify-content: space-between;
            margin: 20px 0;
        }

        .info-box-container {
            flex: 1;
            text-align: center;
        }

        .info-box {
            border: 2px solid ;
            border-radius: 7px;
            padding: 10px;
            font-size: 14px;
            font-weight: bold;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            table-layout: fixed; /* Força largura fixa nas células */
        }
        th, td {
            border: 1px solid black;
            text-align: center;
            padding: 5px;
            font-size: 12px;
            box-sizing: border-box; /* Garante que largura inclua borda e padding */
            overflow: hidden; /* Garante que o conteúdo fique dentro da célula */
        }
        .small-cell {
          width: 20px; /* Largura da célula */
          height: 60px; /* Altura suficiente para o texto rotacionado */
          transform: rotate(90deg); /* Mantém a rotação */
          transform-origin: center center; /* Pivô no centro */
          white-space: nowrap; /* Evita quebra de linha */
          overflow: visible; /* Permite que o texto rotacionado seja exibido corretamente */
          text-align: center; /* Centraliza o texto */
          padding: 0px; /* Espaçamento interno */
          box-sizing: border-box; /* Inclui padding e borda no tamanho */
           font-size: 12px; /* Ajusta o tamanho da fonte */
        }
        .wide-cell {
            width: 530px; /* Largura ajustada para "Aluno" */
            height: 30px;
            text-align: left;
        }
        .narrow-cell {
            width: 100px; /* Ajustando largura para "Matrícula" */
        }
        .extra-narrow-cell {
            width: 30px; /* Ajustando largura para "Nº" */
        }
        .status-cell {
            width: 50px; /* Largura da célula */
          height: 50px; /* Altura suficiente para o texto rotacionado */
          transform: rotate(90deg); /* Mantém a rotação */
          transform-origin: center center; /* Pivô no centro */
          white-space: nowrap; /* Evita quebra de linha */
          overflow: visible; /* Permite que o texto rotacionado seja exibido corretamente */
          text-align: center; /* Centraliza o texto */
          padding: 0px; /* Espaçamento interno */
          box-sizing: border-box; /* Inclui padding e borda no tamanho */
           font-size: 12px; /* Ajusta o tamanho da fonte */
        }
        .date-cell {
            width: 105px; /* Largura ajustada para "Dt. Matrícula" */
        }
        .tf-cell {
            width: 40px; /* Ajustando largura para "TF" */
            height: 50px;
        }
        .legend {
            margin-top: 10px;
            font-size: 12px;
        }
        .footer {
            margin-top: 20px;
            display: flex;
            justify-content: space-between;
            font-size: 12px;
        }
        .signature {
            width: 15%;
            text-align: center;
            border-top: 1px solid black;
            padding-top: 10px;
            margin-top: 40px;
            padding-bottom: 20px;
        }
    </style>
</head>
<body>
    <div class="table-wrapper">
        <div class="header">
            <div class="header-content">
                <div class="logo"></div>
                <div class="header-title">
                    <p style="text-align: right; padding-top: 20px;">Página(s): <strong>1/1</strong></p>
                    <h1 style="font-size: 30px;">NOME DO COLÉGIO</h1>
                    <h2 style="font-size: 30px; padding-top: 12px;">DIÁRIO DE FREQUÊNCIA - 1º BIMESTRE</h2>
                    <p class="info" style="font-size: 12px;">QNQ Conjunto 1, Lotes 19/20, Ceilândia Norte - Ceilândia / DF - CEP: 00000000 - Tel: (00) 0000-0000</p>
                    <p class="info" style="font-size: 12px; margin-top: 0px;">Ato Legal:</p>
                    <p style="text-align: right; margin-top: -15px;">Aulas Ministradas: <strong>12</strong></p>

                </div>
            </div>


            <div class="horizontal-info">
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Período Letivo</div>
                    <div class="info-box">0000</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Disciplina</div>
                    <div class="info-box">[Nome da Disciplina]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Etapa</div>
                    <div class="info-box">[1º Série]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Turno</div>
                    <div class="info-box">[Matutino]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Turma</div>
                    <div class="info-box">[Série A - Matutino]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Curso</div>
                    <div class="info-box">[Ensino Médio]</div>
                </div>
                <div class="info-box-container">
                    <div class="header-label" style="text-align: left;">Professor(a)</div>
                    <div class="info-box">[Nome do Professor]</div>
                </div>
            </div>
        </div>
    <table>
        <thead>
            <tr>
                <th class="extra-narrow-cell">Nº</th>
                <th class="wide-cell">Aluno</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="small-cell">00/00</th>
                <th class="tf-cell">AV1</th>
                <th class="tf-cell">AV2</th>
                <th class="tf-cell">TR1</th>
                <th class="tf-cell">R1</th>
                <th class="tf-cell">AD1</th>
                <th class="tf-cell"></th>

            </tr>
        </thead>
        <tbody>
            <tr>
                <td>1</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr>
                <td>2</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr>
                <td>3</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr>
                <td>4</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr>
                <td>5</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>6</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>7</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>8</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>9</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>10</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>11</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>12</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>13</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>14</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>15</td>

                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr>
                <td>16</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>

            </tr>
                <td>17</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>18</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>19</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>20</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>21</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>22</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>23</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>24</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>25</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>26</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <tr></tr>
                <td>27</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <td>28</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>

            <td>29</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>
            <td>30</td>
                <td style="text-align: left;">[Nome do Aluno]</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="small-cell">*</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">4,00</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">-</td>
                <td class="tf-cell">12</td>
                <td class="tf-cell">-</td>
            </tr>

        </tbody>
    </table>

    <div class="legend">
        <p style="font-size: 20px;"><strong>Legenda:</strong> CS=Cursando, CN=Cancelado, TE=Transferido, TR=Trancado, TI=Transferência Interna, DS=Desistente, TA=Transferido, RM=Remanejado, *=Presença, F=Falta, J=Falta Justificada, RE=Regime Especial, TF=Total Faltas</p>
    </div>

    <div class="footer" style="margin-top: 40px;">
        <div class="signature">
            Data
        </div>
        <div class="signature">
            Assinatura do Professor
        </div>
        <div class="signature">
            Assinatura do Secretário
        </div>
    </div>
</body>
</html>
`
}
