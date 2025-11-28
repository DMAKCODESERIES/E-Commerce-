<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = ["productName", 'old_price', 'new_price', 'imageUrl', 'description', 'sizes', 'stock', 'category_id','tag_id'];

    protected $casts = [
        'sizes' => 'array',
        'tag_id' => 'array',
    ];
    public function category()
    {
        return $this->belongsTo(Lookup::class, 'category_id');
    }

    public function tags()
    {
        return Lookup::where('title', 'tag')
            ->whereIn('id', $this->tag_id ?? [])
            ->get();
    }
    public function getTagsAttribute()
{
    return Lookup::whereIn('id', $this->tag_id ?? [])->get();
}

}
