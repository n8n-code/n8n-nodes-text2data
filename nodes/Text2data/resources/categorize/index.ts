import type { INodeProperties } from 'n8n-workflow';

export const categorizeDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Categorize"
					]
				}
			},
			"options": [
				{
					"name": "Categorize Get",
					"value": "Categorize Get",
					"action": "Test api response without api key",
					"description": "Test api response without api key",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/Categorize"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/Categorize",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Categorize"
					],
					"operation": [
						"Categorize Get"
					]
				}
			}
		},
];
