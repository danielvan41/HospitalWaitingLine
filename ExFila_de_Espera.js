let patients = ["Matheus", "Marcos", "Lucas", "João", "André", "Thomas", "Pedro"]
let Continue = true;
let swtOpt = ""
do {
    
    //.join printa todos elementos do array em uma linha, . map permite passar os parametros de string e indice
alert("Pacientes: \n" + patients.map((patient, index)=> `${index+1}º - ${patient}`).join("\n"))

swtOpt=(prompt(`Para Adicionar um paciente - Digite ADD
    Para consultar o paciente - Digite Consulta
    Para sair do programa - Digite Sair`).toLowerCase())


    

switch (swtOpt){
    case ("add"):
    let newPatient = prompt("Digite o nome do paciente a ser adicionado: ")
    patients.push(newPatient)
    alert("Paciente adicionado")
   
    break;
    case("consulta"):
    let consultadoIndx = prompt("Digite o número do paciente a ser consultado")
    if(consultadoIndx<=patients.length)
    {
        console.log(consultadoIndx)
        consultadoIndx=consultadoIndx-1
        console.log(consultadoIndx)
        alert("Paciente " + patients[consultadoIndx] +" está sendo consultado.")
    }else{
        alert("Paciente não encontrado")
    }
    break;
    case ("sair"):
        Continue=false;
        break;

    default:
        alert("Opção inválida ou erro de digitação.")
}
}
while(Continue==true) 

