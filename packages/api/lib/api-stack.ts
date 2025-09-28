import * as cdk from "aws-cdk-lib";
import * as apigateway from "aws-cdk-lib/aws-apigateway";
import { Runtime } from "aws-cdk-lib/aws-lambda";
import { NodejsFunction } from "aws-cdk-lib/aws-lambda-nodejs";
import { Construct } from "constructs";
import * as path from "path";

// import * as sqs from 'aws-cdk-lib/aws-sqs';

export class ApiStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const greetFn = new NodejsFunction(this, "GreetHandler", {
      entry: path.join(__dirname, "../handlers/greet.ts"),
      runtime: Runtime.NODEJS_20_X,
      handler: "handler",
      timeout: cdk.Duration.seconds(10),
      bundling: {
        forceDockerBundling: false,
      },
    });

    const restApi = new apigateway.RestApi(this, "GreetApi", {
      restApiName: "SampleAPI",
    });

    const v1 = restApi.root.addResource("v1");

    v1.addResource("greet").addMethod(
      "GET",
      new apigateway.LambdaIntegration(greetFn)
    );
  }
}
