import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { analyzeDescription } from './resources/analyze';
import { categorizeDescription } from './resources/categorize';
import { extractDescription } from './resources/extract';

export class Text2data implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'text2data',
		name: 'N8nDevText2data',
		icon: { light: 'file:./text2data.png', dark: 'file:./text2data.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Current api version is v3.4The api methods listed below can be called directly from this page to test the output. You might set the api_key to pre-authenticate all requ..',
		defaults: { name: 'text2data' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevText2dataApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Analyze",
					"value": "Analyze",
					"description": ""
				},
				{
					"name": "Categorize",
					"value": "Categorize",
					"description": ""
				},
				{
					"name": "Extract",
					"value": "Extract",
					"description": ""
				}
			],
			"default": ""
		},
		...analyzeDescription,
		...categorizeDescription,
		...extractDescription
		],
	};
}
