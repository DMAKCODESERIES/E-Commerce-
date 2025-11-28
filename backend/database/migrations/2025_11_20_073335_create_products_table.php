<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('productName');
            $table->decimal('old_price', 8, 2)->nullable();
            $table->decimal('new_price', 8, 2)->nullable();
            $table->text('description')->nullable();
            $table->integer('stock')->default(0);
            $table->json('sizes')->nullable();
           $table->string('imageUrl')->nullable();
           $table->json('tag_id')->nullable()->change();
            // Category foreign key
            $table->unsignedBigInteger('category_id')->nullable();
            $table->foreign('category_id')->references('id')->on('lookups');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
