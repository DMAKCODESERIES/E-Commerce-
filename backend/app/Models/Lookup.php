<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Lookup extends Model
{
    protected $fillable = ['title', 'label', 'value'];

    // Each category has many products
    public function products()
    {
        return $this->hasMany(Product::class, 'category_id');
    }
    
}
