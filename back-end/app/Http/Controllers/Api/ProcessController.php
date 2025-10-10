<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use PHPMailer\PHPMailer;

class ProcessController extends Controller
{
    public function getProcessType()
    {
       $res = DB::table('process_type')->get();
       print(json_encode($res));
    }

    
    public function getProcessStatus()
    {
       $res = DB::table('process_status')->get();
       print(json_encode($res));
    }
    
           
    public function getProcess(Request $request)
    {
       $user = json_decode($request->getContent(), true);

       $where = "1 = 1";

       if ($user["idtype_users"] == 2) 
       {
           $iduser = $user["iduser"];
           $where .= " AND p.iduser = {$iduser}";
       }
             
       $res =  DB::select("SELECT * FROM process p
       JOIN users u on p.iduser = u.iduser
       JOIN process_status ps on p.idprocess_status = ps.idprocess_status
       JOIN process_type pt on p.idprocess_type  = pt.idprocess_type 
       WHERE {$where}
       ORDER BY p.idprocess DESC"); 
       
       print(json_encode($res));
    }

    public function getProcessDetails(Request $request)
    {
        $idprocess = json_decode($request->getContent(), true);

        $res =  DB::select("SELECT * FROM process p
        JOIN users u on p.iduser = u.iduser
        JOIN process_status ps on p.idprocess_status = ps.idprocess_status
        JOIN process_type pt on p.idprocess_type  = pt.idprocess_type 
        WHERE p.idprocess = '{$idprocess}'"); 
       
        print(json_encode($res));
    }

    public function getImagesProcess(Request $request)
    {
        $idprocess = json_decode($request->getContent(), true);

        $res = DB::table('image')->where('idprocess', $idprocess)->get();

        print(json_encode($res));
    }

    public function saveProcess(Request $request)
    {
        $process = json_decode($request->getContent(), true);

        $process["idprocess_status"] = 1;

        $data = $process;

        unset($process["base64image"]);
        
        $idprocess = DB::table('process')->insertGetId($process);
        
        foreach ($data["base64image"] as $key => $value) 
        {
            $image = array(
                "idprocess"   =>  $idprocess,
                "base64image" =>  $value
            );

            DB::table('image')->insertGetId($image);
        }        

    }

    public function updateProcessStatus(Request $request)
    {
        $processModal = json_decode($request->getContent(), true);
        $idprocess = $processModal["idprocess"];
        $idNewStatus = $processModal["idNewStatus"];

        DB::table('process')->where('idprocess', $idprocess)->update(['idprocess_status' => $idNewStatus]);
    
        $description_status = $this->selectNewStatus($idprocess);

        $this->sendEmail($processModal, $description_status);
    }

    private function selectNewStatus($idprocess)
    {
        $res =  DB::select("SELECT * FROM process p
        JOIN process_status ps on p.idprocess_status = ps.idprocess_status
        WHERE p.idprocess = '{$idprocess}'");

        return $res[0]->description_status;
    }

    private function sendEmail($processModal, $description_status)
    {                
        $mail = new PHPMailer\PHPMailer();                 

        $msgBody = utf8_decode(" Olá ". $processModal["name"]. ", o seu Processo Nº ".$processModal["idprocess"]. 
        " foi atualizado para ".$description_status.", confira no sistema!");
        
        $mail->IsSMTP();
        $mail->FromName = 'WT - Soft';
        $mail->From = "contato@wtsoft.com.br";
        $mail->Subject = utf8_decode('Aviso de atualização de Status no Processo: '.$processModal["idprocess"]);
        $mail->AltBody = strip_tags($msgBody);
        $mail->MsgHTML( $msgBody );
        $mail->AddAddress( $processModal["email"] );

                
        $mail->Host = 'smtp.hostinger.com.br';
        $mail->Port = 587; 
        $mail->Username = 'contato@wtsoft.com.br';
        $mail->Password = 'COLOQUE SUA SENHA AQUI';
        $mail->SMTPAuth = TRUE;
        
        if ($mail->Send()) {
            return 'Email enviado com sucesso!';
        } else {
            return 'Falha ao enviar o Email';
        }
    }
}
