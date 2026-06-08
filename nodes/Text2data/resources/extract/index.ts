import type { INodeProperties } from 'n8n-workflow';

export const extractDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Extract"
					]
				}
			},
			"options": [
				{
					"name": "Extract Get",
					"value": "Extract Get",
					"action": "Test api response without api key",
					"description": "Test api response without api key",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/v3/Extract"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /v3/Extract",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Extract"
					],
					"operation": [
						"Extract Get"
					]
				}
			}
		},
];
