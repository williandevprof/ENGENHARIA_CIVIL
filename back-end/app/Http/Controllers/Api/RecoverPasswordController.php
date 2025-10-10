<?php

namespace App\Http\Controllers\api;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;
use PHPMailer\PHPMailer;

use App\Http\Controllers\Api\BcryptController;

class RecoverPasswordController extends Controller
{
    public function recoverPassword(Request $request)
    {
       
        $data = json_decode($request->getContent());

        $email = $data->emailforgotPassword; 
        
        /* Irá verificar se existe esse email no banco de dados*/
        $user = DB::select("SELECT * FROM users 
                WHERE email = '{$email}'"); 
                
                        
        if (!empty($user))
        {           
            $user = $user[0];
                        
            $code = rand();

            $res = $this->send_email($user, $code);
             
            if ($res == "Email enviado com sucesso!")
            {
                
                date_default_timezone_set('America/Sao_Paulo');
                // pega a data e hora atual
                $now = date('Y-m-d H:i');

                $iduser = $user->iduser;
                
                $recover_password = array(
                    'iduser'    => $iduser,
                    'code'      => $code,
                    'datehour'  => $now
                );

                # cadastra o código que foi enviado no email no banco de dados
                DB::table('recover_password')->insertGetId($recover_password);
                
            }

            print(json_encode($res));
                                    
        }
        else
        {
            print(json_encode("Email inexistente em nossa base de dados"));
        }
              
    }


    public function send_email($user, $code)
    {
                
        $mail = new PHPMailer\PHPMailer(); 
                
        $msgBody = utf8_decode(" Olá: ". $user->name. ", o seu código para recupear sua senha é o seguinte: ".$code);
        $mail->IsSMTP();
        $mail->FromName = 'WT - SOFT';
        $mail->From = "contato@wtsoft.com.br";
        $mail->Subject = 'Email para recuperar senha';
        $mail->AltBody = strip_tags($msgBody);
        $mail->MsgHTML( $msgBody );
        $mail->AddAddress( $user->email );

                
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


    public function codeVerify(Request $request)
    {
        $obj = json_decode($request->getContent());

        $code = $obj->code;
        
        /* Irá verificar se existe o código digitado pelo usuário no form para recuperar a senha, e se esse código não está expirado em mais de 5 hora
        no localhost tinha colocado 1, porém o mysql on line está com 3 horas adiantado, por garantia coloquei 5    
        */
        $verificy_code = DB::select("SELECT * FROM recover_password 
                WHERE code = '{$code}'
                AND DATE_ADD(datehour, INTERVAL 5 HOUR) >= NOW()");

        if ($verificy_code)
        {
            /* retorna o id do usuario que está trocando a senha, para inserir
            no input do tipo hidden no form para o alterar senha saber que usuário
            ele precisa alterar
            */
            print(json_encode($verificy_code[0]->iduser));
        }
        else
        {
            print(json_encode("codigo expirado, ou inexistente"));
        }    
    }


    public function updatePassword(Request $request)
    {
        $obj = json_decode($request->getContent(), true);
        
        $newPassword = BcryptController::hash($obj['newPassword']);
        
        $iduser = $obj["iduser"];
        
        DB::table('users')->where('iduser', $iduser)->update(array('password' => $newPassword));
            
    } 
}
