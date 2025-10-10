<?php

use Illuminate\Http\Request;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| is assigned the "api" middleware group. Enjoy building your API!
|
*/

Route::post('login', 'Api\AuthController@login');
Route::post('refresh', 'Api\AuthController@refresh');
Route::post('logout', 'Api\AuthController@logout');

Route::group(['middleware' => 'jwt.auth', 'namespace' => 'Api\\'], 
function()
{
    Route::post('me', 'AuthController@me');
        
});

Route::group(['namespace' => 'Api\\'], 
function()
{
    Route::post('recoverPassword', 'RecoverPasswordController@recoverPassword');
    Route::post('codeVerify', 'RecoverPasswordController@codeVerify');
    Route::post('updatePassword', 'RecoverPasswordController@updatePassword');
    
    Route::post('saveRecordUser', 'RecordUserController@saveRecordUser');

    Route::post('getUsertAuth', 'AuthController@getUsertAuth');

    Route::get('getProcessType', 'ProcessController@getProcessType');
    Route::get('getProcessStatus', 'ProcessController@getProcessStatus');
        
    Route::post('getProcess', 'ProcessController@getProcess');
    Route::post('getProcessDetails', 'ProcessController@getProcessDetails');
    Route::post('getImagesProcess', 'ProcessController@getImagesProcess');
    
    Route::post('saveProcess', 'ProcessController@saveProcess');
    Route::post('updateProcessStatus', 'ProcessController@updateProcessStatus');
    
});


