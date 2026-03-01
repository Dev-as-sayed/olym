import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";
import { log } from "console";

export async function POST(req: Request) {
  try {
    console.log("lof from upload porducts image");

    const formData = await req.formData();
    const files = formData.getAll("image") as File[];

    console.log(files);

    // Validation
    if (!files || files.length === 0) {
      return NextResponse.json({ message: "No images found" }, { status: 400 });
    }

    if (files.length > 5) {
      return NextResponse.json(
        { message: "You can upload a maximum of 5 images" },
        { status: 400 },
      );
    }

    const uploadPromises = files.map(async (file) => {
      const buffer = Buffer.from(await file.arrayBuffer());

      return new Promise<string>((resolve, reject) => {
        cloudinary.uploader
          .upload_stream(
            {
              folder: "products",
              resource_type: "image",
            },
            (error, result) => {
              if (error) reject(error);
              else resolve(result?.secure_url || "");
            },
          )
          .end(buffer);
      });
    });

    const uploadedUrls = await Promise.all(uploadPromises);

    log("Uploaded URLs:", uploadedUrls);

    return NextResponse.json({
      urls: uploadedUrls,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Image upload failed" },
      { status: 500 },
    );
  }
}
