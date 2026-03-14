import { S3Client, ListBucketsCommand } from "@aws-sdk/client-s3";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";

export const s3Client = new S3Client({
  region: "ap-south-1"
});

async function listBuckets() {
  const command = new ListBucketsCommand({});
  const response = await s3Client.send(command);
 // console.log(response.Buckets);
}

export const DynoDB= new DynamoDBClient({
    region:"ap-south-1"
})

listBuckets();
