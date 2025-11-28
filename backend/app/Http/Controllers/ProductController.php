<?php

namespace App\Http\Controllers;

use App\Models\Lookup;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    ////create New Product
    public function index(Request $request)
    {

        $request->validate([
            "productName" => 'required',
            'old_price' => 'required',
            'new_price' => 'required',
            'image' => 'required',
            'description' => 'required',
            'size' => 'required',
            'stock' => 'required',
            'category_id' => 'required',
            'tag_id' => 'required',
        ]);

        if ($request->image) {
            // Decode the Base64 string
            $imageData = base64_decode($request->image);

            // Generate a unique filename
            $fileName = uniqid() . '.png';
            Storage::disk('public')->put('products/' . $fileName, $imageData);

            // Store relative URL for DB
            $imageUrl = 'products/' . $fileName;
        }
        $product = Product::create([
            'productName' => $request->productName,
            'old_price' => $request->old_price,
            'new_price' => $request->new_price,
            'description' => $request->description,
            'sizes' => $request->size,
            'imageUrl' => $imageUrl,
            'stock' => $request->stock,
            'category_id' => $request->category_id,
            'tag_id' => $request->tag_id,

        ]);
        return response()->json([
            'message' => 'product added successfully',
            'product' => $product,
        ]);
    }
    ///Update  Product
    public function updateProduct(Request $request, $id)
    {
        $request->validate([
            "productName" => 'required',
            'old_price' => 'required',
            'new_price' => 'required',
            'description' => 'required',
            'size' => 'required|array',
            'size.*' => 'string',
            'stock' => 'required|integer',
            'category_id' => 'required|exists:lookups,id',
            'image' => 'nullable',
            'tag_id' => 'required',
            'tag_id.*' => 'integer|exists:lookups,id',
        ]);

        $product = Product::findOrFail($id);

        // Default: old image
        $imageUrl = $product->imageUrl;

        // If new image provided
        if ($request->image) {

            // Remove old image
            if ($product->imageUrl && Storage::exists('public/' . $product->imageUrl)) {
                Storage::delete('public/' . $product->imageUrl);
            }

            // Save new image
            $imageData = base64_decode($request->image);
            $imageName = uniqid() . '.png';

             Storage::disk('public')->put('products/' . $imageName, $imageData);

            // NEW image URL (same format as add)
            $imageUrl = "products/" . $imageName;
        }

        // Update DB
        $product->update([
            'productName' => $request->productName,
            'old_price' => $request->old_price,
            'new_price' => $request->new_price,
            'description' => $request->description,
            'sizes' => $request->size,
            'imageUrl' => $imageUrl, // ALWAYS correct format
            'stock' => $request->stock,
            'category_id' => $request->category_id,
            'tag_id' => $request->tag_id,
        ]);

        return response()->json([
            'message' => 'Product updated successfully',
            'product' => $product->load('category'),
        ]);
    }


    public function DeleteProduct($id)
    {
        $product = Product::find($id);

        if (!$product) {
            return response()->json([
                'message' => 'Product not found'
            ], 404);
        }

        $product->delete();

        return response()->json([
            'message' => 'Product successfully deleted'
        ], 200);
    }

    ////Get all Products
    public function getAllProducts()
    {
        $products = Product::with('category')->get();

        foreach ($products as $product) {
            $product->tags = $product->tags;
        }
        return response()->json([
            'products' => $products
        ]);
    }

    ////Get a Product
    public function getProduct($id)
    {
        $product = Product::with(['category'])->find($id);

        if (!$product) {
            return response()->json([
                'message' => 'Product not found',
            ], 404);
        }

        $product->tags = $product->tags;
        return response()->json([
            'products' => $product
        ]);
    }

    ///Get all Categories
    public function getCategories()
    {
        $categories = Lookup::where('title', 'category')->get();
        return response()->json([

            'message' => 'here are all categories',
            'categories' => $categories,
        ]);
    }

    ///Ceate a New Tag
    public function addNewTag(Request $request)
    {
        // Validate the request
        $request->validate([
            'tag' => 'required|string|max:255',
        ]);

        // Create the tag in Lookup table
        $tag = Lookup::create([
            'title' => 'tag',
            'label' => $request->tag,
            'value' => Lookup::where('title', 'tag')->count() + 1,
        ]);

        return response()->json([
            'message' => 'Tag added successfully',
            'data' => $tag,
        ], 201);
    }


    ///Ceate a New category
    public function addLookup(Request $request)
    {

        // Create the tag in Lookup table
        $request->validate([
            'title' => 'required|string',
            'label' => 'required|string',
        ]);

        $value = Lookup::where('title', $request->title)->count() + 1;

        $lookup = Lookup::create([
            'title' => $request->title,
            'label' => $request->label,
            'value' => $value,
        ]);

        return response()->json($lookup);
    }
    ///Get All Tags
    public function getAllTags()
    {
        $allTagsList = Lookup::where('title', 'tag')->get();
        return response()->json([

            'message' => 'here are all tags',
            'tags' => $allTagsList,
        ]);
    }
}
