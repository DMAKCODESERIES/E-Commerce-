<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class Customer extends Model
{
    use HasApiTokens, Notifiable, HasFactory;
      protected $fillable = ['address', 'phone']; 

    public function user()
    {
        return $this->morphOne(User::class, 'userable');
    }
}
