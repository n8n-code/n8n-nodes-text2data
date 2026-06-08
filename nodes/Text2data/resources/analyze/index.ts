import type { INodeProperties } from 'n8n-workflow';

export const analyzeDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Analyze"
					]
				}
			},
			"options": [
				{
					"name": "Analyze Get",
					"value": "Analyze Get",
					"action": "Test api response without api key",
					"description": "Test api response without api key",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/Analyze"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/Analyze",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Analyze"
					],
					"operation": [
						"Analyze Get"
					]
				}
			}
		},
];
