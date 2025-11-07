# Backend Fix for Image Upload

## Current Issue
The backend is trying to access `req.file.path` but `req.file` is undefined when no image is uploaded.

## Backend Code Fix

Update your `registerTruck` method in the merchant controller:

```javascript
async registerTruck(req: any, res: any) {
    try {
        const data = req.body;
        
        // Check if an image was uploaded
        if (req.file) {
            const result = await cloudinary.uploader.upload(req.file.path, {
                folder: "sophali_app", // optional folder
            });
            data.image = result.secure_url;
            data.public_id = result.public_id;
        } else {
            // No image uploaded, use default or provided URL
            data.image = data.logoImageUrl || "default_truck_image.png";
        }
        
        console.log("data", data);
        // const truck = await foodTruckService.registerTruck(data);
        // res.status(200).json(truck);
        
        // For now, just return success
        res.status(200).json({ 
            message: "Food truck registered successfully",
            data: data 
        });
    }
    catch (error: any) {
        console.log("error", error);
        res.status(500).json({ message: error.message });
    }
}
```

## Alternative: Make Image Optional

You can also make the image upload optional in your route:

```javascript
// Make image upload optional
merchantRouter.post("/truck/register", upload.single("image"), merchantController.registerTruck.bind(merchantController));

// Or use upload.any() to accept any files
merchantRouter.post("/truck/register", upload.any(), merchantController.registerTruck.bind(merchantController));
```

## Frontend Changes Made

The frontend now:
1. ✅ Creates FormData properly
2. ✅ Uses the correct field name `"image"` (matches backend expectation)
3. ✅ Only appends image if it's not the default URL
4. ✅ Handles both image upload and URL input scenarios

## Testing

1. **Without Image**: Should work with default image
2. **With Image Upload**: Should upload to Cloudinary and save the URL
3. **With Image URL**: Should save the provided URL directly

## Key Points

- **Field Name**: Use `"image"` (not `"file"`) to match backend expectation
- **File Structure**: Proper file object with `uri`, `type`, and `name`
- **Conditional Upload**: Only upload if image is selected
- **Error Handling**: Backend now handles missing file gracefully
