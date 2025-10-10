<?php

namespace App\Http\Controllers\api;

use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\DB;

use App\Http\Controllers\Api\BcryptController;

class RecordUserController extends Controller
{
    public function saveRecordUser(Request $request)
    {
        $data = json_decode($request->getContent(), true);

        $respValidEmail = $this->validEmail($data["email"]);

        if(!empty($respValidEmail))
        {
            print(json_encode('Email já cadastrado!')); die();
        }
               
        unset($data["confirmPassword"]);

        $data["idtype_users"] = 2;
        $data["password"] = BcryptController::hash($data["password"]);
        
        DB::table('users')->insertGetId($data);
        
    }

    private function validEmail($email)
    {
        $sql = DB::select("SELECT * FROM users 
                WHERE email = '{$email}'"); 

        return $sql;
    }  
   
}
