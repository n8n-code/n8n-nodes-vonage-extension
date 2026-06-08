import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Extension Ctrl Get Account Extensions",
					"value": "Extension Ctrl Get Account Extensions",
					"action": "Get account extensions data by account ID",
					"description": "Get account extensions data by account ID",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/accounts/{{$parameter[\"account_id\"]}}/extensions"
						}
					}
				},
				{
					"name": "Extension Ctrl Get Account Extension By ID",
					"value": "Extension Ctrl Get Account Extension By ID",
					"action": "Get extension data by account ID and extension number",
					"description": "Get extension data by account ID and extension number",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/api/accounts/{{$parameter[\"account_id\"]}}/extensions/{{$parameter[\"extension_number\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /api/accounts/{account_id}/extensions",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extensions"
					]
				}
			}
		},
		{
			"displayName": "Account Id",
			"name": "account_id",
			"required": true,
			"description": "The Vonage Business Cloud account ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extensions"
					]
				}
			}
		},
		{
			"displayName": "Page Size",
			"name": "page_size",
			"description": "Number of records per page",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page_size",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extensions"
					]
				}
			}
		},
		{
			"displayName": "Page",
			"name": "page",
			"description": "Current page number",
			"default": 10,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "page",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extensions"
					]
				}
			}
		},
		{
			"displayName": "Location Id",
			"name": "location_id",
			"description": "Filter by location id",
			"default": 145214,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "location_id",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extensions"
					]
				}
			}
		},
		{
			"displayName": "Phone Number",
			"name": "phone_number",
			"description": "Filter by phone number",
			"default": "14155550100",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "phone_number",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extensions"
					]
				}
			}
		},
		{
			"displayName": "Login Name",
			"name": "login_name",
			"description": "Filter by login name",
			"default": "jsmith",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "login_name",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extensions"
					]
				}
			}
		},
		{
			"displayName": "Email",
			"name": "email",
			"description": "Filter by email address",
			"default": "john.smith@example.com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "email",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extensions"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_bearerauth",
			"type": "string",
			"default": "",
			"description": "HTTP bearer authentication for bearerAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extensions"
					]
				}
			}
		},
		{
			"displayName": "GET /api/accounts/{account_id}/extensions/{extension_number}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extension By ID"
					]
				}
			}
		},
		{
			"displayName": "Account Id",
			"name": "account_id",
			"required": true,
			"description": "The Vonage Business Cloud account ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extension By ID"
					]
				}
			}
		},
		{
			"displayName": "Extension Number",
			"name": "extension_number",
			"required": true,
			"description": "The extension number",
			"default": 789,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extension By ID"
					]
				}
			}
		},
		{
			"displayName": "Bearer Token",
			"name": "security_bearerauth",
			"type": "string",
			"default": "",
			"description": "HTTP bearer authentication for bearerAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Bearer ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Extension Ctrl Get Account Extension By ID"
					]
				}
			}
		},
];
